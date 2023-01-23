import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer, Renderer2, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent, ItemData } from '../common/base.component';
import { ApiActionName, UserMessages, SearchOtherItem } from '../common/constants';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'glitemcodesearch',
    template: require('./glitemcodesearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class GLItemCodeSearchComponent extends BaseComponent {
    private itemCategoryTypeData: Array<ItemData>;
    public gridConfig = this.config;
    public columns: any;
    public localVariables: LocalVariables;

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private globalSettings: GlobalSettings, private renderer: Renderer, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.isSearchReset = false;
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.searchItemCategoryData();
        this.isLoading = true;
    }

    @Input('GLIndicator') GLIndicator;

    @Input('Source') Source;

    @Input('mySelection') mySelection: Object[] = [];

    @Input('GLSearchModuleType') GLSearchModuleType: string = SearchOtherItem.GLSearchModuleTypeAdmin;

    @Input('statementId') statementId: number;

    @Input('calledFrom') calledFrom: string = "";

    @Output('ondblClickGLItemRow')
    ondblClickGLItemRow = new EventEmitter<any>();

    @Output('onselGLItemRow')
    onselGLItemRow = new EventEmitter<any>();

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    public searchItemCategoryData(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "ITEM_CATEGORY" }, ApiActionName.GetSystemCodeNetList).subscribe(result => {
            if (this.GLIndicator == SearchOtherItem.CodesGLItemCode) {
                this.entity.itemCategoryCode = this.getItemValueFromContainer(result.json(), "GLMAPPING");
                this.entity.itemCategory = 'GLMAPPING';
                this.itemCategoryTypeData = [{ itemData: this.entity.itemCategory, itemValue: this.entity.itemCategoryCode }];
            }
            else {
                if (this.GLIndicator == 1) {
                    this.entity.itemCategoryCode = this.getItemValueFromContainer(result.json(), "GLMAPPING");
                    this.entity.itemCategory = 'GLMAPPING';
                    this.itemCategoryTypeData = [{ itemData: this.entity.itemCategory, itemValue: this.entity.itemCategoryCode }];
                }
                else if (this.GLIndicator == 2) {
                    this.itemCategoryTypeData = result.json();
                    let filteredArray = [{ itemData: "GLMAPPING" }];
                    this.itemCategoryTypeData = this.differenceWith(this.itemCategoryTypeData, filteredArray, "itemData");
                }
                else if (this.GLIndicator == 3) {
                    this.itemCategoryTypeData = result.json();
                    let filteredArray = [{ itemData: "GLMAPPING" }, { itemData: "ADVANCE" }, { itemData: "BONUS" }, { itemData: "DEFERMENT" }];
                    this.itemCategoryTypeData = this.differenceWith(this.itemCategoryTypeData, filteredArray, "itemData");
                }
                else {
                    this.itemCategoryTypeData = result.json();
                    if (this.GLIndicator != 1 && this.GLIndicator != 3) {
                        this.itemCategoryTypeData.unshift({ itemData: "ALL", itemValue: "" });
                        this.entity.itemCategoryCode = "";
                        this.entity.itemCategory = 'ALL';
                    }
                }

            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public SearchGLItem(): void {
        if (this.entity.itemCode || this.entity.itemDescription || this.entity.glCode || this.calledFrom == "Residuals") {
            this.isLoading = true;
            if (this.GLSearchModuleType == SearchOtherItem.GLSearchModuleTypeAdmin) {
                this.fservice.SearchGLItem(this.entity).subscribe(result => {
                    this.bindGridData(result, GLItemCodeSearchGridModel);
                },
                    errData => { this.isLoading = false; });
            }
            else if (!isNaN(parseInt(this.GLIndicator)) && this.GLIndicator >= 0) {
                this.fservice.SearchGLItem(this.entity).subscribe(result => {
                    if (this.GLIndicator == 0) {
                        if (this.GLSearchModuleType == '1')
                            this.bindGridData(result, GLItemCodeSearchParticipationItemCodeModel);
                        else
                            this.bindGridData(result, GLItemCodeSearchParticipationModel);
                    }
                    else if (this.GLIndicator == 1) {
                        this.bindGridData(result, GLItemCodeSearchGridModel);
                    }
                },
                    errData => { this.isLoading = false; });
            }
            else {
                this.entity.source = this.Source;
                this.fservice.SearchGLItemDataStaging(this.entity).subscribe(result => {
                    this.bindGridData(result, GLItemCodeSearchDataStagingGridModel);
                },
                    errData => { this.isLoading = false; });
            }
        }
        else
            this.showMessage(UserMessages.GLcodeSearchError);
    }

    onItemCategoryCodeChange(value) {
        if (value)
            this.entity.itemCategoryCode = value;
        else
            this.entity.itemCategoryCode = "";
        this.entity.itemCategory = this.getItemData(this.itemCategoryTypeData, value);
    }

    onClickSearch() {
        this.isChildComponentRowSelected = false;
        this.entity.moduleType = 1;
        if (this.GLIndicator === SearchOtherItem.ItemCode)
            this.entity.GLIND = 5;
        else if (this.GLIndicator === SearchOtherItem.CodesGLItemCode)
            this.entity.GLIND = 1;
        else if (!isNaN(parseInt(this.GLIndicator)) && this.GLIndicator >= 0) {
            this.entity.GLIND = this.GLIndicator;
            this.entity.statementId = this.statementId;
            this.entity.moduleType = this.GLSearchModuleType;
        }
        else
            this.entity.GLIND = 6;
        this.SearchGLItem();
    }

    onClickReset() {
        this.isChildComponentRowSelected = false;
        this.localVariables.selectedItemCategoryData = this.entity.itemCategory;
        this.localVariables.selectedItemCategoryValue = this.entity.itemCategoryCode;
        this.entity = new Entity();
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
        this.entity.itemCategory = this.localVariables.selectedItemCategoryData;
        this.entity.itemCategoryCode = this.localVariables.selectedItemCategoryValue;
        this.gridData = null;
    }

    ondblClickrow(e) {
        this.isChildComponentRowSelected = true;
        this.ondblClickGLItemRow.emit(e);
    }

    onselectGLRow(e) {
        this.isChildComponentRowSelected = true;
        this.onselGLItemRow.emit(e);
    }

    bindGridData(result, gridModel) {
        if (result.json().message.status) {
            this.GridResult = result.json().entityList;
            this.loadData();
            this.columns = gridModel;
        }
        this.isLoading = false;
    }

    private checkFormValid() {
        if (this.GLIndicator == 0 && this.entity.itemCategory)
            return false;
        else if (this.entity.itemCategoryCode)
            return false;
        return true;
    }
}

export class Entity {
    itemCode: string;
    itemDescription: string;
    rootItem: string;
    levelNumber: number;
    glind: string;
    hierarchy: string;
    statementSectionCode: number;
    sectionOperator: number;
    itemCategoryCode: number;
    moduleType: number;
    statementId: number;
    glCode: string;
    Flag: number;
    source: string;
    statementItemCode: string
    statementItemDesc: string
    versionId: string
}

const GLItemCodeSearchParticipationModel = [
    {
        field: 'statementItemCode',
        title: 'Item Code',
        width: 100,
        filterable: true
    },
    {
        field: 'statementItemDesc',
        title: 'Description',
        width: 80,
        filterable: true
    }, {
        field: 'statementId',
        title: 'Stmt Section Code',
        width: 100,
        filter: 'numeric',
        filterable: true
    }, {
        field: 'sectionOperator',
        title: 'Section Operator',
        width: 100,
        filter: 'numeric',
        filterable: true
    }, {
        field: 'glind',
        title: 'Type',
        width: 50,
        filterable: true
    }, {
        field: 'hierarchy',
        title: 'GL Hierarchy',
        width: 80,
        filterable: true
    }

];

export const GLItemCodeSearchGridModel = [
    {
        field: 'itemCode',
        title: 'Item Code',
        width: 100,
        filterable: true
    },
    {
        field: 'itemDescription',
        title: 'Description',
        width: 80,
        filterable: true
    }, {
        field: 'statementSectionCode',
        title: 'Stmt Section Code',
        width: 100,
        filter: 'numeric',
        filterable: true
    }, {
        field: 'sectionOperator',
        title: 'Section Operator',
        width: 100,
        filter: 'numeric',
        filterable: true
    }, {
        field: 'glind',
        title: 'Type',
        width: 50,
        filterable: true
    }, {
        field: 'hierarchy',
        title: 'GL Hierarchy',
        width: 80,
        filterable: true
    }, {
        field: 'rootItem',
        title: 'Root Item',
        width: 80,
        filterable: true
    }];

export const GLItemCodeSearchDataStagingGridModel = [
    {
        field: 'itemCode',
        title: 'Item Code',
        width: 100,
        filterable: true
    },
    {
        field: 'itemDescription',
        title: 'Description',
        width: 80,
        filterable: true
    }, {
        field: 'reverseSignAdd',
        title: 'Reverse Sign',
        width: 50,
        filterable: true,
        hidden: false,
        template: '<input type="checkbox" [checked]="dataItem.reverseSignAdd"/>'
    }];

const GLItemCodeSearchParticipationItemCodeModel = [
    { field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'itemDescription', title: 'Description', width: 80, filterable: true },
    { field: 'statementSectionCode', title: 'Stmt Section Code', width: 100, filter: 'numeric', filterable: true },
    { field: 'sectionOperator', title: 'Section Operator', width: 100, filter: 'numeric', filterable: true },
    { field: 'glind', title: 'Type', width: 50, filterable: true },
    { field: 'hierarchy', title: 'GL Hierarchy', width: 80, filterable: true }];

export class LocalVariables {
    selectedItemCategoryData: string;
    selectedItemCategoryValue: string;
}