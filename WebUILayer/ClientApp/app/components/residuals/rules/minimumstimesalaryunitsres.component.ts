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
    selector: 'minimumstimesalaryunitsres',
    templateUrl: './minimumstimesalaryunitsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MinimumsTimeSalaryUnitsResComponent extends BaseComponent {
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public selectedMenuValue: any;
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public contractTypeList: Array<ItemDataInteger>;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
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
        if (localStorage.getItem("selectedGuild"))
            this.entity.contractVersionId = JSON.parse(localStorage.getItem("selectedGuild")).contractVersionId;
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: this.entity.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList),
        this.autoservice.GetListItemData({ ItemData: 'SAG_CONTRACT_TYPE', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId, gridIndicator: "Grid" }, this.controllerName)]).subscribe(results => {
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
                this.selectedMenuValue = this.minimumsMenuComponent.menuData.filter(x => x.itemValue == '/residuals/rules/minimums-time-and-salary-units')[0];
            }
            this.contractTypeList = results[1].json();
            this.bindGrid(results[2]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickTimeSalaryUnitsHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-time-and-salary-units-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postLoadGridData() {
        this.setTogglePanel(true, false, false);
    }

    private postAddEditRecord(e) {
        this.setEntity();
        this.isLoading = true;
        this.service.SearchDataForDetail({ contractVersionId: this.entity.contractVersionId, mode: this.entity.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.entity = result.json().entity;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.postGridSelectedRecord(e);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public postGridSelectedRecord(e) {
        this.entity.rowCount = "1";
        this.setEntity();
        this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity = this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.map((i) => {
            i.contractTypeDescription = this.getItemData(this.contractTypeList, i.contractTypeCode, '');
            return i;
        });
        if (this.mode == 'Add') {
            var obj = {
                timeSalaryUnitsId: 0, contractTypeCode: 0, timeUnits: null, maxTimeUnits: null,
                salaryUnits: null, maxSalaryUnits: null, contractTypeDescription: ''
            };
            this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.push(obj);
            this.setScrollToBottom(".only-vert-scroll");
        }
    }

    public onChangeContractType(value, index) {
        this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[index].contractTypeCode = value ? value : '';
        this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[index].contractTypeDescription = this.getItemData(this.contractTypeList, value, '');
    }

    public onClickAdd() {
        this.entity.mode = "FirstAdd";
        this.postAddEditRecord(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.entity.mode = "Edit";
        this.postAddEditRecord(null);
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

    private validateSave(mode = null) {
        var preTimeUnits = "-1";
        var preTimeSalaryUnitsId = '';
        for (var i = 0; i < this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.length; i++) {
            if ((!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits) && (mode == 'Next') && (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeSalaryUnitsId)) {
                this.showMessage("Please enter all the 10 Time Units");
                return false;
            }
            if (this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].contractTypeCode) {
                if (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits) {
                    this.showMessage("Time Units " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("timeUnits" + i);
                    });
                    return false;
                }
                else if (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxTimeUnits) {
                    this.showMessage("Maximum Time Units " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("maxTimeUnits" + i);
                    });
                    return false;
                }
                else if (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].salaryUnits) {
                    this.showMessage("Salary Units " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("salaryUnits" + i);
                    });
                    return false;
                }
                else if (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxSalaryUnits) {
                    this.showMessage("Maximum Salary Units " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("maxSalaryUnits" + i);
                    });
                    return false;
                }
            }
            if ((this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits) && (preTimeUnits == '') && (preTimeSalaryUnitsId == '00000')) {
                this.showMessage("Time Units " + i + " should not be blank").subscribe(result => {
                    this.setFocusAfterValidation("timeUnits" + i);
                });
                return false;
            }
            if (!this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].contractTypeCode && (this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits || this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxTimeUnits || this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].salaryUnits || this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxSalaryUnits)) {
                this.showMessage("Please select a Contract Type " + (i + 1)).subscribe(result => {
                    this.setFocusAfterValidation("contractTypeList" + i);
                });
                return false;
            }
            let currentSelection = this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].contractTypeCode;
            if (this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits) {
                for (let j = 1; j < this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.length; j++) {
                    if (i != j) {
                        let tempSelection = this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[j].contractTypeCode;
                        if ((this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[j].timeUnits) && (currentSelection == tempSelection)) {
                            this.showMessage("Duplicate entries not allowed. The Contract type has to be unique for each Time/Salary units").subscribe(result => {
                                this.setFocusAfterValidation("contractTypeList" + i);
                            });
                            return false;
                        }
                    }
                }
            }
            preTimeUnits = this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits ? this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits.toString() : '';
            preTimeSalaryUnitsId = this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeSalaryUnitsId > 0 ? this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeSalaryUnitsId.toString() : '00000';
        }
        return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getTimeSalaryUnitsString()
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.onClickSaveRecord({ contractVersionId: this.entity.contractVersionId, timeAndSalaryStr: this.entity.timeAndSalaryStr, flag: this.entity.flag });
        }
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.mode = null;
        this.getGridData({ contractVersionId: this.entity.contractVersionId, gridIndicator: "Grid" });
    }

    private getTimeSalaryUnitsString() {
        this.entity.timeAndSalaryStr = '';
        for (var i = 0; i < this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.length; i++) {
            if (this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].contractTypeCode > 0 && this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits && this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxTimeUnits && this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].salaryUnits) {
                this.entity.timeAndSalaryStr = this.entity.timeAndSalaryStr + (this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeSalaryUnitsId > 0 ? this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeSalaryUnitsId : '00000') + "~" + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].contractTypeCode + "~" + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].timeUnits + "~" + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxTimeUnits + "~" + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].salaryUnits + "~" + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity[i].maxSalaryUnits + "|";
            }
        }
    }

    public onChangeAutocomplete(value, source, index) {
        this.entity.rowCount = value;
    }

    public onClickAddNewRows() {
        var fieldName = 'contractTypeList' + this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                timeSalaryUnitsId: 0, contractTypeCode: 0, timeUnits: null, maxTimeUnits: null,
                salaryUnits: null, maxSalaryUnits: null, contractTypeDescription: ''
            };
            this.entity.rulesMinimumsTimeSalaryUnitsDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'commonCode', title: 'Contract Type', width: 150, filterable: true },
    { field: 'timeUnits', title: 'Time Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'salaryUnits', title: 'Salary Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'maxTimeUnits', title: 'Maximum Time Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'maxSalaryUnits', title: 'Maximum Salary Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' }];
}


class Entity {
    rulesMinimumsTimeSalaryUnitsDetailEntity: any = [];
}