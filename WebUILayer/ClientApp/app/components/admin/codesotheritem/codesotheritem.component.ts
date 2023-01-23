import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChild, DoCheck, Renderer, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemDataComplex, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, SystemCodeConstants, CodesOtherItemCategoryConstants, SearchOtherItem, ArithmeticOperation } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { GLItemCodeSearchComponent } from "../../flyoffsearch/glitemcodesearch.component";

@Component({
    selector: 'codesotheritem',
    templateUrl: './codesotheritem.component.html',
    styleUrls: ['./codesotheritem.component.css'],
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesOtherItemComponent extends BaseComponent {
    private itemCategorySearchTypeData: Array<ItemData>;
    private itemCategoryTypeData: Array<ItemData>;
    private unitOfMeasurementTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private searchOtherItemModel: any;
    private columns = GridModel;
    private updateModel: any;
    private itemCategoryTypeDataFilter: Array<ItemData>;
    private itemCategory: any;
    private showExpression: boolean = false;
    private expressionFunctionTypeData: Array<ItemData>;
    private expressionOperatorTypeData: Array<ItemData>;
    private isOpenedSearch: boolean = false;
    private isSupervisorOpenSearch: boolean = false;
    private blnError: boolean = false;
    private caretPosition: number = 0;
    private searchType: string;
    private isDConstant: boolean = true;
    private isNConstant: boolean = true;
    private isSConstant: boolean = true;

    @ViewChild(GLItemCodeSearchComponent) gLItemCodeSearchComponent

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.isSearchReset = false;
        this.searchOtherItemModel = new searchContext();
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -2;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
            var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.setButtonPanelAccess(true, true, true);
            }
        }
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private fillAutocomplete() {
        this.getItemCategorySearchTypeList();
        this.getItemCategoryTypeList();
        this.unitOfMeasurementTypeList();
    }

    private getItemCategorySearchTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.ITEM_CATEGORY, sortOrder: 1 }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.itemCategorySearchTypeData = result.json();
            this.itemCategorySearchTypeData = this.itemCategorySearchTypeData.filter(i => i.itemData.trim() == CodesOtherItemCategoryConstants.ALL || i.itemData.trim() == CodesOtherItemCategoryConstants.CONTRACT || i.itemData.trim() == CodesOtherItemCategoryConstants.DCONSTANT || i.itemData.trim() == CodesOtherItemCategoryConstants.NCONSTANT || i.itemData.trim() == CodesOtherItemCategoryConstants.SCONSTANT);

        }, errData => { });
    }

    private getItemCategoryTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.ITEM_CATEGORY, sortOrder: 2 }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.itemCategoryTypeData = result.json();
            this.itemCategoryTypeData = this.itemCategoryTypeData.filter(i => i.itemData.trim() == CodesOtherItemCategoryConstants.SelectOne || i.itemData.trim() == CodesOtherItemCategoryConstants.CONTRACT || i.itemData.trim() == CodesOtherItemCategoryConstants.DCONSTANT || i.itemData.trim() == CodesOtherItemCategoryConstants.NCONSTANT || i.itemData.trim() == CodesOtherItemCategoryConstants.SCONSTANT);

        }, errData => { });
    }

    private unitOfMeasurementTypeList(): void {
        this.AutoService.GetListItemData(null, ApiActionName.GetGLLocationList).subscribe(result => {
            this.unitOfMeasurementTypeData = result.json();
        }, errData => { })
    }

    private expressionFunctionTypeList(): void {
        this.AutoService.GetListItemData(null, ApiActionName.GetExpressionFunctionList).subscribe(result => {
            this.expressionFunctionTypeData = result.json();
            if (this.expressionFunctionTypeData && this.expressionFunctionTypeData.length > 0) {
                this.localvariables.selectedExpressionFunctionTypeData = this.expressionFunctionTypeData[0].itemData;
            }
        }, errData => { })
    }

    private expressionOperatorTypeList(): void {
        this.AutoService.GetListItemData(null, ApiActionName.GetExpressionOperatorList).subscribe(result => {
            this.expressionOperatorTypeData = result.json();
            if (this.expressionOperatorTypeData && this.expressionOperatorTypeData.length > 0) {
                this.localvariables.selectedExpressionOperatortypeData = this.expressionOperatorTypeData[0].itemData;
            }
        }, errData => { })
    }

    private onClickSearch() {
        this.mode = null;
        this.isLoading = true;
        this.searchCodesOtherItemList();
    }

    private searchCodesOtherItemList(): void {
        this.isLoading = true;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(this.searchOtherItemModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.setButtonPanelAccess(false, false, false);
                this.isLoading = false;
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
            }
            else
                this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    private onItemCategoryChange(value) {
        if (value && value != 0) {
            this.localvariables.selectedItemCategoryTypeData = (this.itemCategoryTypeData !== null && this.itemCategoryTypeData !== undefined && this.itemCategoryTypeData.length > 0) ? this.itemCategoryTypeData.find(i => i.itemValue === value).itemData : '';
            this.entity.itemCategoryCode = value;
            this.clearConstantFields();
            this.disableConstantFields(this.localvariables.selectedItemCategoryTypeData)
        }
        else {
            this.localvariables.selectedItemCategoryTypeData = 'Select One';
            this.entity.itemCategoryCode = '';
        }
    }

    disableConstantFields(category) {
        switch (category) {
            case CodesOtherItemCategoryConstants.DCONSTANT:
                this.isDConstant = false;
                this.isNConstant = true;
                this.isSConstant = true;
                break;
            case CodesOtherItemCategoryConstants.NCONSTANT:
                this.isDConstant = true;
                this.isNConstant = false;
                this.isSConstant = true;
                break;
            case CodesOtherItemCategoryConstants.SCONSTANT:
                this.isDConstant = true;
                this.isNConstant = true;
                this.isSConstant = false;
                break;
            case CodesOtherItemCategoryConstants.CONTRACT:
            case CodesOtherItemCategoryConstants.ALL:
                this.isDConstant = true;
                this.isNConstant = true;
                this.isSConstant = true;
                break;
        }
    }

    clearConstantFields() {
        this.entity.sConstant = '';
        this.entity.dConstant = '';
        this.localvariables.dateConstant = null;
        this.entity.nConstant = '';
    }

    private onItemSearchCategoryChange(value) {
        this.searchOtherItemModel.itemCategory = value;
        if (value && value != 0) {
            this.searchOtherItemModel.selectedSearchItemCategoryTypeData = (this.itemCategorySearchTypeData && this.itemCategorySearchTypeData.length > 0) ? this.itemCategorySearchTypeData.find(i => i.itemValue === value).itemData : '';
            this.entity.itemCategoryCode = value;
        }
    }

    private onUnitOfMeasurementChange(value) {
        this.entity.UnitOfMeasurementCode = value;
        if (value && value != 0)
            this.localvariables.selectedUnitOfMeasurementTypeData = (this.unitOfMeasurementTypeData !== null && this.unitOfMeasurementTypeData !== undefined && this.unitOfMeasurementTypeData.length > 0) ? this.unitOfMeasurementTypeData.find(i => i.itemValue === value).itemData : '';

    }

    private onExpressionFunctionChange(value) {
        if (value != 0)
            this.localvariables.selectedExpressionFunctionTypeData = (this.expressionFunctionTypeData !== null && this.expressionFunctionTypeData !== undefined && this.expressionFunctionTypeData.length > 0) ? this.expressionFunctionTypeData.find(i => i.itemValue === value).itemData : '';
    }

    private onExpressionOperatorChange(value) {
        if (value != 0)
            this.localvariables.selectedExpressionOperatortypeData = (this.expressionOperatorTypeData !== null && this.expressionOperatorTypeData !== undefined && this.expressionOperatorTypeData.length > 0) ? this.expressionOperatorTypeData.find(i => i.itemValue === value).itemData : '';
    }

    private openItemCodeFlyoffSearch(type) {
        this.isOpenedSearch = true;
        this.isSupervisorOpenSearch = true;
        this.searchType = type;
    }

    private onClickReset() {
        this.searchOtherItemModel = new searchContext();
        this.localvariables = new LocalVariables();
        this.GridResult = null;
        this.gridData = null;
        this.mode = null;
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
        this.selectedRow = null;
        this.entity = new Entity();
        this.setButtonPanelAccess(true, true, true);
        this.onReturn();
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.setGridScrollPosition();
            this.disableAllButtons();
        }
        else
            this.showMessage(UserMessages.OtherItemSelectionError);
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.getEntityDetails();
    }

    private getEntityDetails() {
        this.getItemCodeDetail();
        this.getExpressionIdDetails();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.getItemCodeDetail();
        this.getExpressionIdDetails();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToMin();
    }

    private onChangeDateConstant(value) {
        this.localvariables.dateConstant = value;
        this.entity.dConstant = this.ConvertToStringDateFormat(value);
    }

    private onClearDateConstant() {
        this.localvariables.dateConstant = null;
        this.entity.dConstant = null;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemCode)) {
            this.showMessage(UserMessages.ItemCodeAlphaNumeric);
            return false;
        }
        if (!this.validateDate(this.entity.dConstant)) {
            if (this.entity.dConstant == Formats.DatePlaceHolder)
                this.entity.dConstant = null;
            else {
                this.showMessage("Invalid Date");
                return;
            }
        }
        this.disableSaveButton = true;
        this.insertUpdateOtheritemetail();
    }

    private insertUpdateOtheritemetail(): void {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.searchCodesOtherItemList();
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        }, errData => {
            this.disableSaveButton = false;
            this.isLoading = false;

        });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.entity.Flag = this.ActionFlags.Add;
        this.mode = UserMessages.PageModeAdd;
        this.setTogglePanel(false, true, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.itemCode != null && this.entity.itemCode != "") {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteOtherItemDetail();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private deleteOtherItemDetail(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchCodesOtherItemList();
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private getItemCodeDetail(): void {
        this.localvariables.itemCode = this.entity.itemCode;
        this.isLoading = true;
        this.service.SearchDataForDetail({ ItemCode: this.entity.itemCode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.itemCode = this.localvariables.itemCode;
                this.localvariables.dateConstant = this.ConvertToDateFormat(this.entity.dConstant);
                this.localvariables.selectedItemCategoryTypeData = this.itemCategoryTypeData.find(i => i.itemValue === (this.entity.itemCategoryCode)).itemData;
                this.localvariables.selectedUnitOfMeasurementTypeData = this.entity.unitOfMeasurementCode === null ? null : this.unitOfMeasurementTypeData.find(i => i.itemValue === this.entity.unitOfMeasurementCode).itemData;
                this.disableConstantFields(this.localvariables.selectedItemCategoryTypeData);
                this.isLoading = false;
                this.setGridScrollPosition();
            } else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private onExpressionClick() {
        this.showExpression = true;
        this.expressionFunctionTypeList();
        this.expressionOperatorTypeList();
        this.localvariables.selectedExpressionFunctionTypeData = '';
        this.localvariables.selectedExpressionOperatortypeData = '';
        this.entity.expStatementItemCode = '';
        this.entity.expItemCode = '';
        this.entity.expression = '';
    }

    private storeCaret(oField) {
        if (oField.selectionStart || oField.selectionStart == '0') {
            this.caretPosition = oField.selectionStart;
        }
    }

    private insertAtCaret(oField, text) {
        if (oField.value !== '' && oField.value !== null && oField.value !== undefined && oField.selectionStart && this.caretPosition > 0) {
            oField.value = oField.value.substring(0, this.caretPosition) + ' ' + text + (oField.value.substring(oField.selectionEnd, oField.value.length).length !== 0 ? (' ' + oField.value.substring(oField.selectionEnd, oField.value.length) + ' ') : '');
            oField.selectionStart = oField.selectionEnd = oField.value.length;
        }
        else {
            oField.value = text + ' ';
        }
        this.entity.expression = oField.value;
    }

    private onApplyClick(type, oField) {
        var text: string = '';
        var fieldValue: string = oField.value;
        if (type === SearchOtherItem.ItemCode)
            text = this.entity.expItemCode;
        else
            text = this.entity.expStatementItemCode;
        if (fieldValue.search(ArithmeticOperation.Sum) != -1 || fieldValue.search(ArithmeticOperation.Min) != -1 || fieldValue.search(ArithmeticOperation.Max) != -1)
            text = text + ",";
        this.insertAtCaret(oField, text);
        this.storeCaret(oField);

    }

    private onCloseReAssignContract() {
        this.showExpression = false;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        this.isSupervisorOpenSearch = false;
    }

    private okSearch() {
        if (!this.localvariables.selectedItemcode || !this.gLItemCodeSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        if (this.searchType === SearchOtherItem.ItemCode) {

            this.entity.expItemCode = this.localvariables.selectedItemcode;
        }
        else {
            this.entity.expStatementItemCode = this.localvariables.selectedItemcode;
        }

        this.localvariables.selectedItemcode = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onExpClearClick() {
        this.entity.expression = "";
    }

    private onExpressionCancelClick() {
        this.showExpression = false;
    }

    private onExpressionOKClick() {
        this.onVerify();
        if (this.blnError != true) {
            if (this.entity.expressionId !== null && this.entity.expressionId !== undefined)
                this.entity.flag = this.ActionFlags.Update;
            else
                this.entity.flag = this.ActionFlags.Add;
            this.entity.type = SearchOtherItem.ItemCode;
            this.service.PostData(this.entity, this.controllerName, ApiActionName.SaveUpdateExpression).subscribe(result => {
                this.searchCodesOtherItemList();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }, errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
            this.showExpression = false;
        }
    }

    private onVerifyClick() {
        this.onVerify();
    }

    private ondblClickGLItem(e) {
        this.assignFlyOffValue(e);
        this.getInputfocusElem();
        this.closeSearch();
    }

    private selectGLItem(e) {
        this.assignFlyOffValue(e);
    }

    assignFlyOffValue(e) {
        this.localvariables.selectedItemcode = e.dataItem.itemCode.trim();
        if (this.searchType === SearchOtherItem.ItemCode) {
            this.entity.expItemCode = e.dataItem.itemCode.trim();
        }
        else {
            this.entity.expStatementItemCode = e.dataItem.itemCode.trim();
        }
    }

    private onVerify() {

        let expressionArray: Array<{ expressionString: string }>;
        let functionArray: Array<string> = new Array();
        let operatorArray: Array<string> = new Array();
        let conjuctionArray: Array<string> = new Array();
        let leparanArray: Array<string> = new Array();
        let reparanArray: Array<string> = new Array();
        let variablearr: Array<string> = new Array();
        let blOpenPeren: boolean = false;
        let blnLperenExists: boolean = false;
        let blnRAlreadyInc: boolean = false;
        let blnFunctionExists: boolean = false;
        var blnPrev: string;
        expressionArray = this.entity.expression.split(" ");
        this.blnError = false;
        for (let i in expressionArray) {
            if (expressionArray[i].toString().toUpperCase() == "IF" || expressionArray[i].toString().toUpperCase() == "ELSE" || expressionArray[i].toString().toUpperCase() == "THEN" || expressionArray[i].toString().toUpperCase() == "TODAY") {
                var fucnString = expressionArray[i].toString();
                if (functionArray.indexOf(fucnString) > -1) {
                    this.blnError = true;
                    this.showMessage(fucnString + UserMessages.ExpressionFunctionError);
                    return;
                }
                functionArray.push(fucnString);
                blnPrev = "FUNC";
            } else if (expressionArray[i].toString() == "+" || expressionArray[i].toString() == "-" || expressionArray[i].toString() == "*" || expressionArray[i].toString() == "/"
                || expressionArray[i].toString() == "=" || expressionArray[i].toString() == ">" || expressionArray[i].toString() == "<" ||
                expressionArray[i].toString() == ">=" || expressionArray[i].toString() == "<=" || expressionArray[i].toString() == "<>") {
                operatorArray.push(expressionArray[i].toString());
                if (blnPrev == "FUNC") {
                    this.blnError = true;
                    this.showMessage(expressionArray[parseInt(i) - 1].toString() + UserMessages.ExpressionVariableError);
                    return;
                }
                blnPrev = "OPR";

            } else if (expressionArray[i].toString().toUpperCase() == "AND" || expressionArray[i].toString().toUpperCase() == "OR") {
                conjuctionArray.push(expressionArray[i].toString());
                blnPrev = "CONJ";
                operatorArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                functionArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
            } else {
                if (expressionArray[i].toString().substring(0, 1) == "(") {
                    leparanArray.push(expressionArray[i].toString().substring(0, 1));
                    functionArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                    operatorArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                    blnPrev = "leperen";
                    blOpenPeren = true;
                    blnLperenExists = true;
                } else if (expressionArray[i].toString().substring(1, 1) == ")") {
                    reparanArray.push(expressionArray[i].toString());
                    blOpenPeren = false;
                    blnRAlreadyInc = false;
                    if (functionArray.indexOf("IF") != -1) {
                        let count: number = Number(i) + 1;
                        if (count < expressionArray.length) {
                            if (expressionArray[count].toString() == "+" || expressionArray[count].toString() == "-" || expressionArray[count].toString() == "*" ||
                                expressionArray[count].toString() == "/" || expressionArray[count].toString() == "=" || expressionArray[count].toString() == ">" ||
                                expressionArray[count].toString() == "<" || expressionArray[count].toString() == ">=" || expressionArray[count].toString() == "<="
                                || expressionArray[count].toString() == "<>") {
                                leparanArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                                reparanArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                                functionArray.push(UserMessages.OtherItemVerifyButtonBlankValue);
                            }
                        }
                    }
                    blnPrev = "rperen";
                } else if (expressionArray[i].toString().toUpperCase() == "SUM" || expressionArray[i].toString().toUpperCase() == "MIN" || expressionArray[i].toString().toUpperCase() == "MAX" || expressionArray[i].toString().toUpperCase() == "TODAY") {
                    if (blnFunctionExists) {
                        this.showMessage(expressionArray[i].toString() + UserMessages.ExpressionOnlyOneFunction);
                        this.blnError = true;
                        return;
                    }

                    let stractualexpr: any;
                    functionArray.push("not used");
                    functionArray.push(expressionArray[i].toString());
                    let intStartPerenPos = 0;
                    let intEndPerenPos = 0;
                    stractualexpr = this.entity.expression;
                    if (stractualexpr.indexOf("(") > -1) {
                        leparanArray.push("(");
                        intStartPerenPos = stractualexpr.indexOf("(");
                    } if (stractualexpr.indexOf(")") > -1) {
                        reparanArray.push(")");
                        intEndPerenPos = stractualexpr.indexOf(")");
                    }

                    var strSumvars = stractualexpr.substring(intStartPerenPos + 1, intEndPerenPos);
                    strSumvars = strSumvars.split(",");

                    for (let x in strSumvars) {
                        variablearr[Number(x)] = strSumvars[x].toString();
                        conjuctionArray.push(",");
                    }
                    reparanArray.push(")");

                } else {
                    variablearr.push(expressionArray[i].toString());
                    blnPrev = "VAR";
                    if (blOpenPeren) {
                        if (expressionArray[i].toString().substring(1, 1) != "(") {
                            blnRAlreadyInc = true;
                        }
                        if (expressionArray[i].toString().substring(1, 1) != ")") {
                            blnLperenExists = true;
                        }

                    }
                }
            }
        }
        var intstr = "";
        for (let v in variablearr) {
            var date = Date.parse(variablearr[v].toString());
            if (isNaN(Number(variablearr[v].toString())) && isNaN(date) && variablearr[v].toString() != UserMessages.OtherItemVerifyButtonBlankValue) {
                if (variablearr.indexOf(".") == -1) {
                    variablearr[v] = variablearr[v];
                }
                intstr = intstr + variablearr[v].toString() + "|";
            }
        }
        this.entity.itemString = intstr;
        let itmstrtmp: Array<string> = new Array();
        let actitm: string;
        itmstrtmp = intstr.split("|");

        for (let varCount = 0; varCount < itmstrtmp.length - 1; varCount++) {
            actitm = itmstrtmp[varCount].toString().split(".").toString();
            if (actitm != null && actitm != "" && actitm.length >= 1 && this.entity.expItemCode) {
                if (actitm[1].toUpperCase() == this.entity.expItemCode.toString().toUpperCase()) {
                    this.blnError = true;
                    this.showMessage(UserMessages.ExpressionItemCannotRefer);
                    return;
                }
            }
        }
        var maxVal = functionArray.length;
        var tmpVal = variablearr.length;
        if (maxVal < tmpVal)
            maxVal = tmpVal;
        tmpVal = operatorArray.length;
        if (maxVal < tmpVal)
            maxVal = tmpVal;
        tmpVal = conjuctionArray.length;
        if (maxVal < tmpVal)
            maxVal = tmpVal;

        let strFunc: string;
        let strVar: string;
        let strOpr: string;
        let strOprnd: string;
        let strConjunc: string;
        let strline: string;
        let strLPeren: string;
        let strRPeren: string;
        let operandArray: Array<string> = new Array();
        let exprlineinfo: string[][] = new Array();
        let intoprctr: number = 1;
        var intI: number;
        let nextfuncval: string;
        let nextrperenval: string;
        var Ltmpstr = "";
        var Rtmpstr = "";
        for (intI = 0; intI < maxVal; intI++) {

            if (intI <= functionArray.length) {
                if (functionArray[intI] != undefined) {
                    strFunc = functionArray[intI].toString();
                }
                else
                    strFunc = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strFunc = UserMessages.OtherItemVerifyButtonBlankValue;

            if (intI <= leparanArray.length) {
                if (leparanArray[intI] != undefined) {
                    strLPeren = leparanArray[intI].toString();
                }
                else
                    strLPeren = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strLPeren = UserMessages.OtherItemVerifyButtonBlankValue;

            if (variablearr[intI] != undefined) {
                if (intI < variablearr.length) {
                    strVar = variablearr[intI].toString();
                    var date = Date.parse(variablearr[intI].toString());
                    if (!isNaN(Number(variablearr[intI].toString())) && !isNaN(date)) {
                        operandArray.push(strVar);
                        strVar = UserMessages.OtherItemVerifyButtonBlankValue;
                    }
                    else {
                        if (intoprctr <= operatorArray.length) {
                            if (intI + 1 < functionArray.length)
                                nextfuncval = functionArray[intI + 1].toString().toUpperCase();
                            else
                                nextfuncval = UserMessages.OtherItemVerifyButtonBlankValue;
                            if (intI < functionArray.length) {
                                if (intI < reparanArray.length)
                                    nextrperenval = reparanArray[intI].toString().toUpperCase();
                                else
                                    nextrperenval = UserMessages.OtherItemVerifyButtonBlankValue;
                            }
                            if (nextfuncval == UserMessages.OtherItemVerifyButtonBlankValue && nextrperenval == UserMessages.OtherItemVerifyButtonBlankValue) {
                                strOpr = operatorArray[intoprctr - 1];
                                intoprctr = intoprctr + 1;
                            } else if (nextrperenval != undefined && nextfuncval != undefined) {
                                if (nextrperenval != UserMessages.OtherItemVerifyButtonBlankValue && nextfuncval == UserMessages.OtherItemVerifyButtonBlankValue) {
                                    strOpr = operatorArray[intoprctr - 1];
                                    intoprctr = intoprctr + 1;
                                }
                                else
                                    strOpr = UserMessages.OtherItemVerifyButtonBlankValue;
                            }
                            else
                                strOpr = UserMessages.OtherItemVerifyButtonBlankValue;

                        } else
                            strOpr = UserMessages.OtherItemVerifyButtonBlankValue;

                    }
                } else
                    strVar = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strVar = UserMessages.OtherItemVerifyButtonBlankValue;
            if (operandArray != undefined) {
                if (intI < operandArray.length) {
                    strOprnd = operandArray[intI].toString();
                    if (strOpr == "") {
                        if (intoprctr < operatorArray.length) {
                            if (intI + 1 < functionArray.length)
                                nextfuncval = functionArray[intI + 1].toString();
                            if (intI < functionArray.length) {
                                if (intI <= reparanArray.length) {
                                    nextrperenval = reparanArray[intI].toString();
                                } else {
                                    nextrperenval = UserMessages.OtherItemVerifyButtonBlankValue;
                                }
                            }
                            if (nextfuncval == UserMessages.OtherItemVerifyButtonBlankValue && nextrperenval == UserMessages.OtherItemVerifyButtonBlankValue) {
                                strOpr = operatorArray[intoprctr - 1];
                                intoprctr = intoprctr + 1;
                            }
                            else if (nextrperenval != UserMessages.OtherItemVerifyButtonBlankValue && nextfuncval != UserMessages.OtherItemVerifyButtonBlankValue) {
                                strOpr = operatorArray[intoprctr - 1];
                                intoprctr = intoprctr + 1;
                            }
                        } else
                            strOpr = UserMessages.OtherItemVerifyButtonBlankValue;
                    }
                    else
                        strOpr = UserMessages.OtherItemVerifyButtonBlankValue;
                } else
                    strOprnd = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strOprnd = UserMessages.OtherItemVerifyButtonBlankValue;
            if (reparanArray != undefined) {
                if (intI < reparanArray.length)
                    strRPeren = reparanArray[intI].toString();
                else
                    strRPeren = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strRPeren = UserMessages.OtherItemVerifyButtonBlankValue;
            if (conjuctionArray != undefined) {
                if (intI < conjuctionArray.length)
                    strConjunc = conjuctionArray[intI].toString()
                else
                    strConjunc = UserMessages.OtherItemVerifyButtonBlankValue;
            }
            else
                strRPeren = UserMessages.OtherItemVerifyButtonBlankValue;
            //strline = strline + strFunc.toUpperCase() + "|" + strLPeren + "|" + strVar + "|" + strOpr + "|" + strOprnd.toUpperCase() + "|" + strRPeren + "|" + strConjunc.toUpperCase() + "|~";

            exprlineinfo[intI] = [];
            if (strFunc != undefined)
                exprlineinfo[intI][0] = strFunc;
            //else
            //    exprlineinfo[intI][0] = "";
            if (strLPeren != undefined)
                exprlineinfo[intI][1] = strLPeren;
            //else
            //    exprlineinfo[intI][1] = "";
            if (strVar != undefined)
                exprlineinfo[intI][2] = strVar;
            //else
            //    exprlineinfo[intI][2] = "";
            if (strOpr != undefined)
                exprlineinfo[intI][3] = strOpr;
            //else
            //    exprlineinfo[intI][3] = "";
            if (strOprnd != undefined)
                exprlineinfo[intI][4] = strOprnd;
            //else
            //    exprlineinfo[intI][4] = "";
            if (strRPeren != undefined)
                exprlineinfo[intI][5] = strRPeren;
            //else
            //    exprlineinfo[intI][5] = "";
            if (strConjunc != undefined)
                exprlineinfo[intI][6] = strConjunc;
            //else
            //    exprlineinfo[intI][6] = "";

            strFunc = "";
            strVar = "";
            strOpr = "";
            strOprnd = "";
            strConjunc = "";
        }

        var variablecount: number = 0;
        var operatorcount: number = 0;

        for (var intI = 0; intI < exprlineinfo.length; intI++) {
            if (exprlineinfo[Number(intI)][0].toUpperCase() == "THEN" && exprlineinfo[Number(intI)][2].toString() == UserMessages.OtherItemVerifyButtonBlankValue && exprlineinfo[Number(intI)][4].toString() == UserMessages.OtherItemVerifyButtonBlankValue) {
                this.blnError = true;
                this.showMessage("THEN has to be followed by a result");
                return;
            } else if (exprlineinfo[Number(intI)][0].toUpperCase() == "ELSE" && exprlineinfo[Number(intI)][2].toString() == UserMessages.OtherItemVerifyButtonBlankValue && exprlineinfo[Number(intI)][4].toString() == UserMessages.OtherItemVerifyButtonBlankValue) {
                this.blnError = true;
                this.showMessage("ELSE has to be followed by a result");
                return;
            } if (exprlineinfo[Number(intI)][2].toString() != UserMessages.OtherItemVerifyButtonBlankValue) {
                variablecount = variablecount + 1;
            } if (exprlineinfo[Number(intI)][3].toString() != UserMessages.OtherItemVerifyButtonBlankValue) {
                operatorcount = operatorcount + 1
            }
        }
        if (exprlineinfo[0][0].toString().toUpperCase() != "SUM" && (exprlineinfo[0][0].toString().toUpperCase() != "MIN") && (exprlineinfo[0][0].toString().toUpperCase() != "MAX") && (exprlineinfo[0][0].toString().toUpperCase() != "TODAY")) {
            if (variablecount != 0 && operatorcount == 0) {
                this.blnError = true;
                this.showMessage("operators missing in the expression");
                return;
            }
        }
        Ltmpstr = leparanArray.join(",");
        Ltmpstr = Ltmpstr.replace(UserMessages.OtherItemVerifyButtonBlankValue, "");
        Ltmpstr = Ltmpstr.replace("notused", "");
        Ltmpstr = Ltmpstr.replace(",", "");

        Rtmpstr = reparanArray.join(",");
        Rtmpstr = Rtmpstr.replace(UserMessages.OtherItemVerifyButtonBlankValue, "");
        Rtmpstr = Rtmpstr.replace("notused", "");
        Rtmpstr = Rtmpstr.replace(",", "");

        if (Rtmpstr.length != Ltmpstr.length) {
            this.blnError = true;
            this.showMessage("Opening braces and Closing braces doesn't match");
            return;
        }
        let blnThenFound: boolean = false;
        let blnifExists: boolean = false;

        if (functionArray.length > 0) {
            if (functionArray[0].toString().toUpperCase() == "IF") {
                blnifExists = true;
                for (let intI = 0; intI < functionArray.length; intI++) {
                    if (functionArray[intI].toString().toUpperCase() == "THEN") {
                        blnThenFound = true;
                    }
                    if (blnThenFound != true && functionArray[intI].toString().toUpperCase() == "ELSE") {
                        this.blnError = true;
                        this.showMessage("ELSE has to come after THEN");
                        return;
                    }
                }
                if (operatorArray.length == 0) {
                    this.blnError = true;
                    this.showMessage("Operators are missing in the expression");
                    return;
                }
            }
        }
        if (blnifExists == true && blnThenFound != true) {
            this.blnError = true;
            this.showMessage("IF has to be accompanied by a THEN");
            return;
        } if (variablearr.length == 0) {
            this.blnError = true;
            this.showMessage("An Expression has to have atleast one item");
            return;
        }
        if (!this.blnError)
            this.showMessage("No Errors found in the expression");
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    getExpressionIdDetails() {
        this.service.GetData(this.entity, this.controllerName, ApiActionName.OtherItemGetExpressionIdDetails).subscribe(result => {
            if (result.json().message.status && result.json().entity !== null) {
                this.entity.expressionId = result.json().entity.expressionId;
                this.entity.expression = result.json().entity.expression;
                this.isLoading = false;
                this.setGridScrollPosition();
            }
            else
                this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'ItemCode':
                this.entity.expItemCode = null;
                break;
            case 'statementItemCode':
                this.entity.expStatementItemCode = null;
                break;
        }
    }
}

export const GridModel = [{
    field: 'itemCode',
    title: 'Item Code',
    width: 150,
    filterable: true,
    hidden: false,
}, {
    field: 'itemDescription',
    title: 'Description',
    width: 360,
    filterable: true,
    hidden: false
}, {
    field: 'expressionIndicator',
    title: 'Expression',
    width: 100,
    filterable: true,
    hidden: false
}
]
export class searchContext {
    itemCode: string;
    itemDescription: string;
    itemCategory: string;
    selectedSearchItemCategoryTypeData: string = "ALL";
};
export class LocalVariables {
    selectedItemCategoryTypeData: string = "Select One";
    selectedUnitOfMeasurementTypeData: string;
    selectedExpressionFunctionTypeData: string;
    selectedExpressionOperatortypeData: string;
    dateConstant: Date;
    selectedItemcode: string;
    itemCode: string;
};
export class Entity {
    itemCode: string;
    itemDescription: string;
    expression: string;
    itemCategory: string;
    parentItemCode: string;
    parentLevelNumber: string;
    eventCode: string;
    expressionId: number;
    itemCategoryCode: number;
    unitOfMeasurementCode: string;
    autoIndicator: boolean;
    dConstant: string;
    sConstant: string;
    nConstant: number;
    Flag: number;
    expStatementItemCode: string;
    expItemCode: string;
    type: string;
    itemString: string;
    expressionIndicator: string;
};