import { Component, ViewContainerRef, NgZone, Router, ViewChild, ElementRef } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";
import { MinimumsMenuResComponent } from './minimumsmenures.component';

@Component({
    selector: 'minimums-allocationjobcatres',
    templateUrl: './minimumsallocationjobcatres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MinimumsAllocationJobCatResComponent extends BaseComponent {
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public r2mList: Array<ItemData>;
    public jobCategoryList: Array<ItemDataInteger>;
    public unitsDisable: boolean = false;
    public amtFieldsIds: any = [2, 3];
    public selectedMenuValue: any;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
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
            let selectedGuild = JSON.parse(localStorage.getItem("selectedGuild"));
            this.entity.contractVersionId = selectedGuild.contractVersionId;
            this.entity.guildStakeholderRoleId = selectedGuild.guildStkRoleId;
        }
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: this.entity.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList),
        this.autoservice.GetListItemData({}, ApiActionName.GetMarketListRes),
        this.autoservice.GetListItemData({ ItemValue: this.entity.guildStakeholderRoleId }, ApiActionName.GetRulesMinimumsJobCategoryList),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId }, this.controllerName)]).subscribe(results => {
            if (results[0].json()) {
                this.minimumsMenuComponent.menuData.splice(6);
                results[0].json().forEach((obj, index) => {
                    if (index < (results[0].json().length - 1) || results[0].json().length == 1)
                        if ((obj.itemData.indexOf("Allo") >= 0) && results[0].json().length == 1)
                            this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                        else
                            this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                    else {
                        if (obj.sort != "")
                            this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                    }
                });
                var units = this.minimumsMenuComponent.menuData.filter(x => x.itemValue == '/residuals/rules/minimums-allocation-by-job-category-unit');
                var percent = this.minimumsMenuComponent.menuData.filter(x => x.itemValue == '/residuals/rules/minimums-allocation-by-job-category-percent');
                if (units.length > 0) {
                    this.selectedMenuValue = units[0];
                    this.unitsDisable = false;
                }
                else if (percent.length > 0) {
                    this.selectedMenuValue = percent[0];
                    this.unitsDisable = true;
                }
            }
            this.r2mList = results[1].json();
            this.jobCategoryList = results[2].json();
            this.bindGrid(results[3]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (!d.unitsPercentage)
                d.unitsPercentage = 0.00;
            if (!d.units)
                d.units = 0.00;
        })
    }

    private postSelectGridRow(e) {
        this.isLoading = true;
        this.setEntity();
        this.service.SearchData({ mode: e, contractVersionId: this.entity.contractVersionId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.rulesMinimumsAllocationJobCatDetailEntity = result.json().entityList;
                this.entity.rulesMinimumsAllocationJobCatDetailEntity = this.entity.rulesMinimumsAllocationJobCatDetailEntity.map((i, index) => {
                    i.selectedR2mGroupDesc = this.getItemData(this.r2mList, i.r2mGroupCode, null);
                    i.selectedjobCategoryData = this.getItemData(this.jobCategoryList, i.talentRoleId, null);
                    return i;
                });
                this.entity.rowCount = "1";
                if (this.mode == 'Add') {
                    this.entity.rulesMinimumsAllocationJobCatDetailEntity.push({
                        unitsId: null, talentRoleId: null, r2mGroupCode: null, units: null,
                        unitsPercentage: null, selectedjobCategoryData: null, selectedR2mGroupDesc: null,
                    });
                    this.setScrollToBottom(".only-vert-scroll");
                }
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickAdd() {
        this.postSelectGridRow('View');
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.postSelectGridRow('View');
        this.selectedRow = { dataItem: null };
        this.onClickUpdateRecord();
    }

    public closeChild() {
        this.mode = null;
        this.close();
    }

    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case 'jobCategoryList':
                this.entity.rulesMinimumsAllocationJobCatDetailEntity[index].talentRoleId = value ? value : null;
                this.entity.rulesMinimumsAllocationJobCatDetailEntity[index].selectedjobCategoryData = this.getItemData(this.jobCategoryList, value, null);
                break;
            case 'r2mList':
                this.entity.rulesMinimumsAllocationJobCatDetailEntity[index].r2mGroupCode = value ? value : null;
                this.entity.rulesMinimumsAllocationJobCatDetailEntity[index].selectedR2mGroupDesc = this.getItemData(this.r2mList, value, null);
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getUnitsString()
            this.onClickSaveRecord(this.entity);
        }
    }

    private validateSave() {
        var previousUnits = "-1";
        var previousUnitsId = "";
        for (var i = 0; i < this.entity.rulesMinimumsAllocationJobCatDetailEntity.length; i++) {
            var r2m = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].r2mGroupCode;
            var jobCategory = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].talentRoleId;
            var units = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].units != null ? this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].units.toString() : null;
            var percent = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsPercentage != null ? this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsPercentage.toString() : null;
            var unitsId = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsId;
            if ((!r2m) && (jobCategory || units)) {
                this.showMessage("Please Select a value from " + (i + 1) + " Release to market combo").subscribe(result => {
                    this.setFocusAfterValidation("r2mList" + i);
                });
                return false;
            }
            if (units && (!previousUnits) && (!previousUnitsId)) {
                this.showMessage("Units " + (i) + " should not be blank").subscribe(result => {
                    this.setFocusAfterValidation("units" + (i - 1));
                });
                return false;
            }
            if (jobCategory) {
                if (!r2m) {
                    this.showMessage("Please select an item for Release To Market").subscribe(result => {
                        this.setFocusAfterValidation("r2mList" + i);
                    });
                    return false;
                }
                if (!this.unitsDisable && !units) {
                    this.showMessage("Units " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("units" + i);
                    });
                    return false;
                }
                if (this.unitsDisable && !percent) {
                    this.showMessage("Percent " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("unitsPercentage" + i);
                    });
                    return false;
                }
            }
            if (jobCategory && r2m && (units || percent)) {
                var duplicateArray = this.entity.rulesMinimumsAllocationJobCatDetailEntity.filter(d => d.talentRoleId && d.r2mGroupCode && (d.units != null || d.unitsPercentage != null) && d.talentRoleId == jobCategory && d.r2mGroupCode == r2m);
                if (duplicateArray.length > 1) {
                    this.showMessage("Duplicate entries not allowed. The Job Category and Release To Market have to be unique for each unit/percent value");
                    return false;
                }
            }
            previousUnits = units;
            previousUnitsId = unitsId;
        }
        return true;
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.mode = null;
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private gridSearch() {
        this.getGridData({ contractVersionId: this.entity.contractVersionId });
    }

    private getUnitsString() {
        this.entity.rowString = '';
        for (var i = 0; i < this.entity.rulesMinimumsAllocationJobCatDetailEntity.length; i++) {
            var r2m = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].r2mGroupCode;
            if (r2m) {
                var jobCategory = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].talentRoleId ? this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].talentRoleId : '';
                var units = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].units != null ? this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].units.toFixed(2) : '';
                var percent = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsPercentage != null ? (this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsPercentage / 100) : 'NAN';
                var unitsId = this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsId ? this.entity.rulesMinimumsAllocationJobCatDetailEntity[i].unitsId : '00000';
                this.entity.rowString = this.entity.rowString + unitsId + "~" + jobCategory + "~" + r2m + "~" + units + "~" + percent + "|";
            }
        }
    }

    public onClickHistory() {
        if (this.selectedMenuValue.itemValue == '/residuals/rules/minimums-allocation-by-job-category-unit')
            this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-allocation-by-job-category-unit-history";
        else
            this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-allocation-by-job-category-percent-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickAddNewRows() {
        var fieldName = 'jobCategoryList' + this.entity.rulesMinimumsAllocationJobCatDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                unitsId: null, talentRoleId: null, r2mGroupCode: null, units: null,
                unitsPercentage: null, selectedjobCategoryData: null, selectedR2mGroupDesc: null,
            };
            this.entity.rulesMinimumsAllocationJobCatDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'newContractTypeDescription', title: 'Job Category', width: 200, filterable: true },
    { field: 'r2mGroupCode', title: 'Release to Market', width: 100, filterable: true },
    { field: 'units', title: 'Units', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'unitsPercentage', title: 'Percent', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
}

class Entity {
    rulesMinimumsAllocationJobCatDetailEntity: any = [];
}