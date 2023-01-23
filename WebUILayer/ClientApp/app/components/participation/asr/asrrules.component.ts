import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ActionFlags, ToasterType } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';


@Component({
    selector: 'asr-rules',
    templateUrl: './asrrules.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ASRRulesComponent extends BaseComponent {

    constructor(public _router: Router
        , public aservice: AuthenticationService
        , public _message: DialogService
        , public toastr: ToastsManager
        , public vcr: ViewContainerRef
        , public toastrOptions: ToastOptions
        , public service: ParisDBService
        , private globalSettings: GlobalSettings
        , private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.getGridData({});
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ ruleId: e.dataItem.ruleId });
    }

    public postSelectedRecord() {
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    public preLoadGridData() {
        let minusPipe = new MinusSignToParens();

        if (this.GridResult) {
            this.GridResult.forEach((item) => {
                if (item.ruleValueTypeDesc == "MONEY") {
                    item.ruleValue = minusPipe.transformWithDollor(Number.parseFloat(item.ruleValue));
                }

            });
        }
    }

    public validateRules(): boolean {
        if (this.entity.ruleValueRequiredInd && !this.entity.ruleValue) {
            return false;
        }

        if (this.entity.childRulesList) {
            if (this.entity.childRulesList.find(i => i.ruleValueRequiredInd && !i.ruleValue)) {
                return false;
            }
        }

        return true;
    }

    public onClickSave() {
        if (this.checkRuleValueType()) {
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public checkRuleValueType(): boolean {
        let errorMesssages: string[] = [];
        let errorFlag: boolean = false;

        if (this.entity.ruleValueRequiredInd) {
            if (!this.entity.ruleValue) {
                errorMesssages.push('Rule ' + this.entity.ruleNumber + ' - Rule value is required.');
                errorFlag = true;
            }
            else {
                if (this.entity.ruleValueTypeDesc == 'INTEGER') {
                    if (!this.isInt(this.entity.ruleValue)) {
                        errorMesssages.push('Rule ' + this.entity.ruleNumber + ' - Rule value is not a valid integer.');
                        errorFlag = true;
                    }
                }
                else if (this.entity.ruleValueTypeDesc == 'DECIMAL' || this.entity.ruleValueTypeDesc == 'MONEY' || this.entity.ruleValueTypeDesc == 'PERCENTAGE') {
                    if (!this.isNumber(this.entity.ruleValue)) {
                        errorMesssages.push('Rule ' + this.entity.ruleNumber + ' - Rule value is not a valid float/decimal.');
                        errorFlag = true;
                    }
                }
                else if (this.entity.ruleValueTypeDesc == 'DATE') {
                    if (!this.validateDate(this.entity.ruleValue)) {
                        errorMesssages.push('Rule ' + this.entity.ruleNumber + ' - Rule value is not a valid date.');
                        errorFlag = true;
                    }
                }
            }
        }

        if (this.entity.childRulesList) {
            this.entity.childRulesList.forEach((childEntity) => {
                if (childEntity.ruleValueRequiredInd) {
                    if (!childEntity.ruleValue) {
                        errorMesssages.push('Rule ' + childEntity.ruleNumber + ' - Rule value is required.');
                        errorFlag = true;
                    }
                    else {
                        if (childEntity.ruleValueTypeDesc == 'INTEGER') {
                            if (!this.isInt(childEntity.ruleValue)) {
                                errorMesssages.push('Rule ' + childEntity.ruleNumber + ' - Rule value is not a valid integer.');
                                errorFlag = true;
                            }
                        }
                        else if (childEntity.ruleValueTypeDesc == 'DECIMAL' || childEntity.ruleValueTypeDesc == 'MONEY' || childEntity.ruleValueTypeDesc == 'PERCENTAGE') {
                            if (!this.isNumber(childEntity.ruleValue)) {
                                errorMesssages.push('Rule ' + childEntity.ruleNumber + ' - Rule value is not a valid float/decimal.');
                                errorFlag = true;
                            }
                        }
                        else if (childEntity.ruleValueTypeDesc == 'DATE') {
                            if (!this.validateDate(childEntity.ruleValue)) {
                                errorMesssages.push('Rule ' + childEntity.ruleNumber + ' - Rule value is not a valid date.');
                                errorFlag = true;
                            }
                        }
                    }
                }
            });
        }

        if (errorFlag) {
            errorMesssages.push('lastUserMessage');

            this.showMessage('Validation Failed!', 'Error', errorMesssages);
            return false;
        }

        return true;
    }

    public validateRuleNine(e, paramRuleNumber: string) {
        if (this.entity.ruleNumber == 'R9') {
            if (paramRuleNumber === 'R9A' || paramRuleNumber === 'R9B') {
                this.entity.childRulesList.filter(i => i.ruleNumber == 'R9B' || i.ruleNumber == 'R9A').map(i => {
                    i.ruleIncludedInd = e.target.checked;
                });
            }
        }
    }

    public closeChild() {
        this.close();

        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        { field: 'ruleId', title: 'ruleId', width: 20, filterable: true, hidden: true },
        { field: 'parentRuleId', title: 'parentRuleId', width: 20, filterable: false, hidden: true },
        { field: 'ruleNumber', title: 'Rule Number', width: 50, filterable: true },
        { field: 'ruleDescription', title: 'Rule Description', width: 250, filterable: true, template: '<div [innerHtml]="dataItem.ruleDescription"></div>' },
        { field: 'ruleIncludedInd', title: 'Rule Included', width: 100, filterable: true, template: '<input type="checkbox" [checked] = "dataItem.ruleIncluded" />' },
        { field: 'ruleValue', title: 'Rule Value', width: 100, filterable: true },
        { field: 'ruleValueTypeDesc', title: 'ruleValueTypeDesc', width: 100, filterable: false, hidden: true }
    ]
}

class Entity {
    ruleId: number;
    parentRuleId: number;
    ruleNumber: string;
    ruleDescription: string
    ruleIncludedInd: boolean;
    ruleValue: any;
    ruleValueRequiredInd: boolean;
    ruleValueTypeCd: boolean;
    ruleValueTypeDesc: string;
    childRulesList: RulesChildEntity = new RulesChildEntity();
}

class RulesChildEntity {
    ruleId: number;
    parentRuleId: number;
    ruleNumber: string;
    ruleDescription: string
    ruleIncludedInd: boolean;
    ruleValue: any;
    ruleValueRequiredInd: boolean;
    ruleValueTypeCd: boolean;
    ruleValueTypeDesc: string;
}