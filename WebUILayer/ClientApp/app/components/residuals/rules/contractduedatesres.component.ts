import { Component, ViewContainerRef, Router, NgZone, ViewChild } from '../../angular.component';
import { BaseComponent, ItemDataInteger, ItemData, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';

@Component({
    selector: 'contract-duedatesres',
    templateUrl: './contractduedatesres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractDueDatesResComponent extends BaseComponent {
    public selectedMenuValue: any;
    public calcFrequencyList: Array<ItemDataInteger>;
    public r2mList: Array<ItemData>;
    @ViewChild("daysDue") daysDue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Contract Due Dates", itemValue: "/residuals/rules/contract-duedates" };
        this.entity = new Entity();
        this.searchModel = { versionEffDate: '', versionExpDate: '' };
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (selectedNode) {
            this.entity.contractVersionId = selectedNode.contractVersionId;
            this.entity.guildStkRoleId = selectedNode.guildStkRoleId;
        }
    }

    private getData() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({ ItemData: "RES_PYMT_FREQ", ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId }, this.controllerName)]).subscribe(results => {
            this.r2mList = results[0].json();
            this.calcFrequencyList = results[1].json();
            if (results[2].json().message.status)
                this.searchModel = results[2].json().entity;
            else
                this.showMessage(results[2].json().message.lastUserMessage, UserMessages.showMessageTitle, results[2].json().message.userMessages);
            this.bindGrid(results[3]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private gridSearch() {
        this.getGridData({ contractVersionId: this.entity.contractVersionId });
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                d.revenueBasedIndicator = d.revenueBasedIndicator == true ? "Y" : "N";
                d.usageBasedIndicator = d.usageBasedIndicator == true ? "Y" : "N";
            });
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.searchModel.contractVersionDueDateId = this.entity.contractVersionDueDateId;
        this.getGridSelectedRecord({ contractVersionDueDateId: this.entity.contractVersionDueDateId });
    }

    public postSelectedRecord() {
        this.setEntity();
        this.entity.contractVersionDueDateId = this.searchModel.contractVersionDueDateId;
        this.entity.selectedCalcFrequencyData = this.getItemData(this.calcFrequencyList, this.entity.calcFrequencyCode, null);
        this.entity.selectedR2mGroupData = this.getItemData(this.r2mList, this.entity.r2mGroupCode, null);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.setEntity();
        this.onClickAddRecord();
    }

    public onClickSave() {
        if (!(this.entity.revenueBasedIndicator || this.entity.usageBasedIndicator)) {
            this.showMessage('Please check at least one among Revenue/Usage.');
            return false;
        }
        if (this.entity.revenueBasedIndicator && !this.entity.calcFrequencyCode) {
            this.showMessage('Please select an item from Calculation Frequency for Revenue based calculations').subscribe(result => {
                this.setFocusAfterValidation("calcFrequencyList");
            });
            return;
        }
        if (!this.numberRangeValidationWithFocus(this.entity.daysDue, 0, 999999999, 'Days Due should range only between 0 and 999999999', "daysDue"))
            return false;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'r2mList':
                this.entity.r2mGroupCode = value ? value : null;
                this.entity.selectedR2mGroupData = this.getItemData(this.r2mList, this.entity.r2mGroupCode, null);
                break;
            case 'calcFrequencyList':
                this.entity.calcFrequencyCode = value ? value : null;
                this.entity.selectedCalcFrequencyData = this.getItemData(this.calcFrequencyList, this.entity.calcFrequencyCode, null);
                break;
            default: break;
        }
    }

    public postclickAddRecord() {
        setTimeout(() => {
            this.setFocusAfterValidation("r2mList");
            this.daysDue.numericInput.nativeElement.setAttribute('maxlength', 10);
        }, 100);
    }

    public postclickUpdateRecord() {
        this.postclickAddRecord();
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'r2mGroupDescription', title: 'Release To Market', width: 200, filterable: true },
    { field: 'revenueBasedIndicator', title: 'Revenue Based', width: 80, filterable: true },
    { field: 'usageBasedIndicator', title: 'Usage Based', width: 80, filterable: true },
    { field: 'daysDue', title: 'Days Due', width: 80, filterable: true, format: '{0:d}', filter: 'numeric', alignment: 'text-right' },
    { field: 'systemCodeDescription2', title: 'Calculation Frequency', width: 120, filterable: true }]
}

class Entity { }