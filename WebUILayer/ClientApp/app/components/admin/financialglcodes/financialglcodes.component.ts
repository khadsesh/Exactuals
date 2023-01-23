import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChildren, QueryList, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { ToasterType, TreeNode, UserMessages, ApiActionName, ActionFlags, FinancialGLCodesConst, GridRecordNavDirection, SearchSetting, Formats } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { AutoCompleteModule, DropDownsModule } from '@progress/kendo-angular-dropdowns';

@Component({
    selector: 'financialglcodes',
    templateUrl: './financialglcodes.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }

})

export class FinancialGLCodesComponent extends BaseComponent {
    private columns = GridModel;
    private updateglcolumns = UpdateGLGridModel;
    private viewTypeData: Array<{ itemValue: number, itemData: string }> = [{ itemData: "G/L Codes", itemValue: 1 }, { itemData: "Update GL Information", itemValue: 2 }];
    private glSourceTypeData: ItemData[] = new Array<ItemData>();
    private r2mTypeData: ItemData[] = new Array<ItemData>();
    private glCodesTypeData: ItemData[] = new Array<ItemData>();
    private overRideTypeData: ItemData[] = new Array<ItemData>();
    private searchModelEntity: SearchModel;
    private localVariables: LocalVariables;
    private updateglGridData: GridDataResult;
    private gridUpdateglData: Array<UpdateGLCodesEntity>;
    private gridState: State = {
        sort: [],
        skip: 0,
        take: 10
    };
    private isOpenedSearch = false;
    private selectedNode: TreeNode;
    private destinationNode: TreeNode;
    private RowIndex: number;
    private lastPaggingDirection: string;
    @ViewChildren('autocomplete') private r2mAutocompletes: QueryList<any>;
    @ViewChildren('overRideautocomplete') private overRideautocompletes: QueryList<any>;
    @ViewChildren('territoryoverRideautocomplete') private territoryoverRideautocompletes: QueryList<any>;

    constructor(public service: ParisDBService, private autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, public _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.fillAutoComplete();
        this.entity = new Entity();
        this.searchModelEntity = new SearchModel();
        this.localVariables = new LocalVariables();
    }

    ngOnInit() {
        this.setTogglePanel(true, false, false);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.buttonPanelAccess.DisableDelete = true;
                    this.buttonPanelAccess.DisableAdd = true;
                    this.buttonPanelAccess.DisableEdit = true;
                    this.GetWindowAccessForUserRole();
                }
            }
        });
        this.textAreaResize();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
    }

    private textAreaResize() {
        let tx = (<HTMLInputElement[]><any>document.querySelectorAll(".dynamic-textarea textarea"));
        for (let i = 0; i < tx.length; i++) {
            tx[i].addEventListener("input", () => {
                tx[i].style.height = 'auto';
                if (!(<HTMLInputElement>tx[i]).value)
                    tx[i].style.height = 20 + 'px';
                else
                    tx[i].style.height = (tx[i].scrollHeight - 10) + 'px';
            });
        }
    }

    private glSourceTypeList() {
        this.autoservice.GetListItemData(null, ApiActionName.GetGLSourceList).subscribe(result => {
            this.glSourceTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getR2MTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetMktR2MListCode).subscribe(result => {
            this.r2mTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private overRideTypeList() {
        this.autoservice.GetListItemData({ itemData: 'Override_type' }, ApiActionName.GetSystemCodeListCommonCode).subscribe(result => {
            this.overRideTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private fillAutoComplete() {
        this.glSourceTypeList();
        this.getR2MTypeList();
    }

    private onGLSourceTypeChange(value) {
        if (value) {
            this.searchModelEntity.glSourceCode = value;
            this.localVariables.selectedSearchGLSourceCodeData = this.glSourceTypeData.length > 0 ? this.glSourceTypeData.find(i => i.itemValue == value).itemData : '';
        }
    }

    private onviewTypeChange(value) {
        this.localVariables.glCode = null;
        this.searchModelEntity.glCode = '';
        this.localVariables.type = value;
        this.localVariables.selectedType = this.getItemDataFromContainer(this.viewTypeData, value);
        this.gridUpdateglData = null;
        this.GridResult = null;
        this.gridData = null;
        this.onReturn();
        this.buttonPanelAccess.DisableDelete = true;
        this.buttonPanelAccess.DisableEdit = true;
        this.GetWindowAccessForUserRole();
    }

    private onGLSourceTypeUpdateChange(value) {
        if (this.entity.flag != this.ActionFlags.Update)
            this.entity.glSourceCode = value;
        this.localVariables.selectedGLSourceCodeData = this.getItemDataFromContainer(this.glSourceTypeData, value);
    }

    private onGLSourceUpdateTypeChange(value) {
        this.searchModelEntity.glSourceCode = value;
        this.searchModelEntity.glSourceCodeData = this.getItemDataFromContainer(this.glSourceTypeData, value);
        this.entity.glSourceCode = value;
    }


    private onReleaseMarketTypeChange(value) {
        this.entity.releaseToMarketCode = value;
        this.localVariables.selectedreleaseToMarketCodeData = this.getItemDataFromContainer(this.r2mTypeData, value);
    }

    private searchFinancialGLCodes() {
        this.isLoading = true;
        this.service.SearchData(this.searchModelEntity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.buttonPanelAccess.DisableAdd = false;
                this.GridResult.length > 0 ? this.buttonPanelAccess.DisableEdit = false : this.buttonPanelAccess.DisableEdit = true;
                this.GetWindowAccessForUserRole();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.setButtonPanelAccess(false, false, true);
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private searchFinancialGLUpdateGLCodes() {
        this.isLoading = true;
        this.service.GetData(this.searchModelEntity, this.controllerName, ApiActionName.FinancialTblUpdateGLGetFinancialGLUpdateGLCodesItem).subscribe(result => {
            if (result.json().message.status) {
                this.gridUpdateglData = result.json().entityList;
                this.gridUpdateglData.forEach(d => {
                    d.releaseToMarketCodeOverride = d.releaseToMarketCodeOverrideIndicator == 0 ? '' : this.overRideTypeData.length > 0 ? this.overRideTypeData.find(i => i.itemValue == d.releaseToMarketCodeOverrideIndicator.toString()).itemData : '';
                    d.territoryCodeOverride = d.territoryCodeOverrideIndicator == 0 ? '' : this.overRideTypeData.length > 0 ? this.overRideTypeData.find(i => i.itemValue == d.territoryCodeOverrideIndicator.toString()).itemData : '';
                });
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.customLoadData();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getFinancialGLCodesDetail() {
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.localVariables.selectedreleaseToMarketCodeData = this.entity.releaseToMarketCode ? this.entity.releaseToMarketCode : FinancialGLCodesConst.DefaultReleaseMarketData;
                this.localVariables.selectedGLSourceCodeData = this.glSourceTypeData.length > 0 ? this.glSourceTypeData.find(i => i.itemValue == this.entity.glSourceCode).itemData : '';
                this.entity.effectiveDate = this.ConvertToDateFormat(this.entity.formattedEffectiveDate);
                this.entity.expirationDate = this.ConvertToDateFormat(this.entity.formattedExpirationDate);
                this.localVariables.disableReActivate = false;
                this.setGridScrollPosition();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private onClickGridPagging(mode: string) {
        switch (mode) {
            case 'T':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.First);
                break;
            case 'P':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.Previous);
                break;
            case 'N':
                if (this.lastPaggingDirection == GridRecordNavDirection.Last || this.gridData.total < SearchSetting.DBPaggingSize) {
                    this.showMessage(UserMessages.NoMoreRecordError);
                }
                else {
                    this.lastPaggingDirection = '';
                    this.processGridReBind(GridRecordNavDirection.Next);
                }
                break;
            case 'L':
                this.lastPaggingDirection = GridRecordNavDirection.Last;
                this.processGridReBind(GridRecordNavDirection.Last);
                break;
            default: mode = GridRecordNavDirection.Current;
                break;
        }
    }

    private processGridReBind(direction) {
        this.searchModelEntity.direction = direction;
        this.searchModelEntity.oldGlSourceCode = null;
        this.searchModelEntity.oldGlCode = null;
        let index = this.gridData.total;
        let rowIndex = 0;
        if (this.searchModelEntity.direction != GridRecordNavDirection.Previous) {
            rowIndex = index - 1;
        }
        if (this.searchModelEntity.direction == GridRecordNavDirection.Previous || this.searchModelEntity.direction == GridRecordNavDirection.Next) {
            this.searchModelEntity.oldGlSourceCode = this.gridData.data[rowIndex].glSourceCode;
            this.searchModelEntity.oldGlCode = this.gridData.data[rowIndex].glCode;
        }
        this.searchFinancialGLCodes();
    }

    private insertUpdateFinancialGLCodes() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                if (this.entity.flag != this.ActionFlags.Add) {
                    this.getFinancialGLCodesDetail();
                    this.setTogglePanel(true, true, false);
                    this.ChangePanSizeToHalf();
                }
                else
                    this.onReturn();
                if (this.searchModelEntity.glSourceCode.trim() != '')
                    this.searchFinancialGLCodes();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onEffectiveDateChange(value) {
        this.entity.effectiveDate = value;
        this.entity.formattedEffectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onEffectiveDateClear(value) {
        this.entity.effectiveDate = null;
        this.entity.formattedEffectiveDate = null;
    }

    private onExpirationChange(value) {
        this.entity.expirationDate = value;
        this.entity.formattedExpirationDate = this.ConvertToStringDateFormat(value);
    }

    private onExpirationClear(value) {
        this.entity.expirationDate = null;
        this.entity.formattedExpirationDate = null;
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private setEventParams(e) {
        this.isLoading = true;
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.getFinancialGLCodesDetail();
        this.setTogglePanel(true, true, false);
    }

    private onClickReset() {
        this.searchModelEntity = new SearchModel();
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
        this.GridResult = null;
        this.gridData = null;
        this.onReturn();
    }

    private onClickSearch() {
        if ((this.searchModelEntity.level1.trim().length > 0 || this.searchModelEntity.level2.trim().length > 0
            || this.searchModelEntity.level3.trim().length > 0 || this.searchModelEntity.level4.trim().length > 0
            || this.searchModelEntity.level5.trim().length > 0 || this.searchModelEntity.level6.trim().length > 0
        ) && this.searchModelEntity.glCode.trim().length > 0)
            this.showMessage(UserMessages.FinancialGLCodesSearchCriteriaError);
        else {
            this.mode = null;
            this.entity = new Entity();
            this.searchModelEntity.direction = GridRecordNavDirection.Current;
            this.searchFinancialGLCodes();
            this.onReturn();
        }
    }

    private onClickUpdateGLSearch() {
        this.searchModelEntity.glCode = this.localVariables.glCode.replace(/,/g, "|");
        this.searchFinancialGLUpdateGLCodes();
        this.overRideTypeList();
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            if (this.entity.formattedExpirationDate != null)
                this.showMessage(UserMessages.FinancialExpiredGLSourceCodeError);
            else {
                this.mode = UserMessages.PageModeEdit;
                this.entity.flag = this.ActionFlags.Update;
                this.setTogglePanel(true, true, true);
                this.ChangePanSizeToMin();
                this.disableSaveButton = false;
                this.setGridScrollPosition();
            }
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.releaseToMarketCode = '';
        this.localVariables.selectedreleaseToMarketCodeData = FinancialGLCodesConst.DefaultReleaseMarketData;
        this.entity.glSourceCode = FinancialGLCodesConst.DefaultGLSource;
        this.localVariables.type = 1;
        this.localVariables.selectedType = FinancialGLCodesConst.DefaultSearchType;
        this.mode = UserMessages.PageModeAdd;
        this.entity.flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickSave() {
        if (this.entity.effectiveDate == undefined || this.entity.effectiveDate == null)
            this.showMessage(UserMessages.ExpirationDateRequiredError);
        else {
            if (this.entity.expirationDate != null && this.entity.expirationDate != undefined && (this.entity.effectiveDate > this.entity.expirationDate)) {
                this.showMessage(UserMessages.CodesGLItemActivityDateComparisonError);
                return;
            }
            if (this.entity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.effectiveDate))
                return;
            if (this.entity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.expirationDate))
                return;
            if (!this.validateDate(this.entity.formattedExpirationDate)) {
                if (this.entity.formattedExpirationDate == Formats.DatePlaceHolder)
                    this.entity.formattedExpirationDate = null;
                else {
                    this.showMessage("Invalid Expiration Date ");
                    return;
                }
            }
            this.isLoading = true;
            this.disableSaveButton = true;
            this.insertUpdateFinancialGLCodes();

        }
    }

    private onReactivateClick() {
        if (this.entity.glSourceCode != undefined && this.entity.glSourceCode != null) {
            if (this.entity.expirationDate == null)
                this.showMessage(UserMessages.FinancialGLSourceCodeReActivateError);
            else {
                this.localVariables.disableReActivate = true;
                this.entity.effectiveDate = this.entity.expirationDate;
                this.entity.effectiveDate.setUTCDate(this.entity.expirationDate.getUTCDate() + 1);
                this.entity.formattedEffectiveDate = this.ConvertToStringDateFormat(this.entity.effectiveDate);
                this.entity.expirationDate = null;
                this.entity.formattedExpirationDate = null;
                this.mode = UserMessages.PageModeReActivate;
                this.entity.flag = this.ActionFlags.ReActivate;
                this.setTogglePanel(true, true, true);
                this.ChangePanSizeToMin();
                this.disableSaveButton = false;
            }
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private customLoadData() {
        this.updateglGridData = { data: this.gridUpdateglData, total: this.gridUpdateglData.length };
        if (this.updateglGridData.total < 1)
            this.showMessage("No matching G/L codes found");
    }

    private convertDate(inputFormat) {
        function pad(s) { return (s < 10) ? '0' + s : s; }
        var d = new Date(inputFormat);
        return [pad(d.getMonth() + 1), pad(d.getDate()), d.getFullYear()].join('/');
    }

    private onOKUpdateGLClick() {
        var MarketError = false;
        var TerritoryError = false;
        this.gridUpdateglData.forEach(d => {
            d.releaseToMarketCodeOverrideIndicator = (d.releaseToMarketCodeOverride == null || d.releaseToMarketCodeOverride == '') ? 0 : this.overRideTypeData.length > 0 ? Number(this.overRideTypeData.find(i => i.itemData.trim() == d.releaseToMarketCodeOverride.trim()).itemValue) : 0;
            d.territoryCodeOverrideIndicator = (d.territoryCodeOverride == null || d.territoryCodeOverride == '') ? 0 : this.overRideTypeData.length > 0 ? Number(this.overRideTypeData.find(i => i.itemData.trim() == d.territoryCodeOverride.trim()).itemValue) : 0;
            if ((!d.releaseToMarketCode && d.releaseToMarketCodeOverrideIndicator != 0) ||
                (d.releaseToMarketCode && d.releaseToMarketCodeOverrideIndicator == 0))
                MarketError = true;
            if ((!d.territoryCode && d.territoryCodeOverrideIndicator != 0) ||
                (d.territoryCode && d.territoryCodeOverrideIndicator == 0))
                TerritoryError = true;
        });
        if (MarketError)
            this.showMessage(UserMessages.FinancialUpdateGLCodeMarketCodeError);
        else if (TerritoryError)
            this.showMessage(UserMessages.FinancialUpdateGLCodeTerritoryCodeError);
        else {
            this.entity.updateGLCodesDetails = this.gridUpdateglData;
            this.postFinancialupdateGLCodes();
        }
    }

    private onCancelUpdateGLClick() {
        this.gridUpdateglData = null;
        this.updateglGridData = null;
    }

    private postFinancialupdateGLCodes() {
        this.service.PostData(this.entity, this.controllerName, ApiActionName.FinancialTblUpdateGLpostFinancialupdateGLCodes).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.searchFinancialGLUpdateGLCodes();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage);
            }
        }, errData => { this.isLoading = false; });
    }

    private openTerritoryFlyoffSearch(rowIndex) {
        this.isOpenedSearch = true;
        this.RowIndex = rowIndex;
    }

    public onCloseSearch() {
        this.isOpenedSearch = false;
    }

    private onDestinationNodeClick(node: TreeNode) {
        this.destinationNode = node;
    }

    public selectterritoryCode() {
        if (!this.destinationNode) {
            this.showMessage(UserMessages.okselectRecord);
            return false;
        }
        this.gridUpdateglData[this.RowIndex].territoryCode = this.destinationNode.territoryCode;
        this.isOpenedSearch = false;
    }

    private releaseautCompleteClick(i, e) {
        this.r2mAutocompletes.toArray()[i].toggle(true);
    }

    private overRideautocompleteClick(i, e) {
        this.overRideautocompletes.toArray()[i].toggle(true);
    }

    private territoryoverRideautocompleteClick(i, e) {
        this.territoryoverRideautocompletes.toArray()[i].toggle(true);
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    private clearFlyOffSearchCustom(event, index, source) {
        event.target.previousElementSibling.previousElementSibling.value = "";
        event.target.parentNode.classList.remove('focused');
        this.gridUpdateglData[index].territoryCode = null;
    }


    private onGridR2MChange(i, e) {
        this.gridUpdateglData[i].releaseToMarketCode = this.getItemDataFromContainerLocal(this.r2mTypeData, e);
    }

    private onGridOverRideTypeDataChange(i, e) {
        this.gridUpdateglData[i].releaseToMarketCodeOverride = this.getItemDataFromContainerLocal(this.overRideTypeData, e);
    }

    private onGridTerritoryCodeOverrideChange(i, e) {
        this.gridUpdateglData[i].territoryCodeOverride = this.getItemDataFromContainerLocal(this.overRideTypeData, e);
    }

    private getItemDataFromContainerLocal(lstContainer, strValue) {
        return strValue ? lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemData.toLowerCase() == strValue.toLowerCase()) != null ? lstContainer.find(i => i.itemData.toLowerCase() == strValue.toLowerCase()).itemData : '') : '' : '';
    }
}

export const GridModel = [{
    field: 'glSourceCode',
    title: 'GL Source',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'glCode',
    title: 'GL Code',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'glDescription',
    title: 'Description',
    width: 180,
    filterable: true,
    hidden: false
}, {
    field: 'formattedEffectiveDate',
    title: 'Effective Date',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'formattedExpirationDate',
    title: 'Expiration Date',
    width: 80,
    filterable: true,
    hidden: false
}];

export const UpdateGLGridModel = [{
    field: 'glCode',
    title: 'GL Code',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'glDescription',
    title: 'Description',
    width: 160,
    filterable: true,
    hidden: false
}, {
    field: 'releaseToMarketCode',
    title: 'R2M',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'releaseToMarketCodeOverrideIndicator',
    title: 'R2M Override',
    width: 60,
    filterable: true,
    hidden: false
}, {
    field: 'territoryCode',
    title: 'Terr Code',
    width: 80,
    filterable: true,
    hidden: false
}, {
    field: 'territoryCodeOverrideIndicator',
    title: 'Terr Override',
    width: 60,
    filterable: true,
    hidden: false
}, {
    field: 'excludItemMappingIndicator',
    title: 'Excl. Item Mapping',
    width: 80,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox" [checked]="dataItem.defaultStIndex" disabled />'
}];

class SearchModel {
    glSourceCode: string = '';
    glSourceCodeData: string = '';
    glCode: string = '';
    glDescription: string = '';
    level1: string = '';
    level2: string = '';
    level3: string = '';
    level4: string = '';
    level5: string = '';
    level6: string = '';
    oldGlSourceCode: string = '';
    oldGlCode: string = '';
    direction: string = '';
}

class Entity extends SearchModel {
    formattedEffectiveDate: string;
    formattedExpirationDate: string;
    releaseToMarketCode: string;
    outsideDistributionIndicator: string;
    reverseSignIndicator: boolean;
    excludItemMappingIndicator: boolean;
    effectiveDate: Date;
    expirationDate: Date;
    releaseToMarketCodeOverrideIndicator: number;
    releaseToMarketCodeOverride: string;
    territoryCodeOverrideIndicator: number;
    territoryCodeOverride: string;
    territoryCode: string;
    updateGLCodesDetails: UpdateGLCodesEntity[] = new Array<UpdateGLCodesEntity>();
}

class UpdateGLCodesEntity {
    glSourceCode: string = '';
    glCode: string = '';
    releaseToMarketCode: string;
    releaseToMarketCodeOverrideIndicator: number;
    releaseToMarketCodeOverride: string;
    territoryCode: string;
    territoryCodeOverrideIndicator: number;
    territoryCodeOverride: string;
    excludItemMappingIndicator: boolean;
}

class LocalVariables {
    type: number;
    selectedType: string;
    selectedreleaseToMarketCodeData: string;
    selectedGLSourceCodeData: string;
    disableReActivate: boolean;
    selectedGLSourceData: string;
    selectedSearchGLSourceCodeData: string;
    glCode: string;
}