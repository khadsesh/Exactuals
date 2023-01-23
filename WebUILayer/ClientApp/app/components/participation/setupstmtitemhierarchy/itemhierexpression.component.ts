import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ArithmeticOperation } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-expression',
    templateUrl: './itemhierexpression.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierExpressionComponent extends BaseComponent {
    @Input('stmtId') stmtId: any;
    @Input('versionId') versionId;
    @Input('level') level: any;
    @Input('accessControl') accessControl: boolean;
    @Input('minMaxId') minMaxId;
    @Input('itemCode') itemCode;
    private tempFlyoffRow: any;
    private flyOffMode: string = '';
    private caretPosition: number = 0;
    private autoDataSource: AutoDataSource;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.entity.statementId = this.stmtId;
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        forkJoin([this.autoservice.GetListItemData(null, ApiActionName.GetExpressionOperatorList),
        this.service.SearchData({ ContractGroupId: selectedContractGroup.groupId, ContractId: selectedContractGroup.contractId }, "SetupContractStmtProcOrder")]
        ).subscribe(results => {
            this.autoDataSource.expressionOperatorTypeData = results[0].json();
            this.entity.expressionOperatorId = this.getFirstItemValueFromContainer(this.autoDataSource.expressionOperatorTypeData);
            this.entity.expressionOperatorData = this.getFirstItemDataFromContainer(this.autoDataSource.expressionOperatorTypeData);
            this.entity.expressionFunctionId = this.getFirstItemValueFromContainer(this.autoDataSource.expressionFunctionTypeData);
            this.entity.expressionFunctionData = this.getFirstItemDataFromContainer(this.autoDataSource.expressionFunctionTypeData);
            this.message = results[1].json().message
            if (this.message.status) {
                let obligationData = [];
                results[1].json().entityList.forEach(d => { obligationData.push({ itemData: d.obligationNumber, itemValue: d.statementId }) });
                this.autoDataSource.ObligationData = obligationData;
                let firstItemIndex = this.autoDataSource.ObligationData.findIndex(d => d.itemValue == this.stmtId);
                if (firstItemIndex > 0)
                    this.autoDataSource.ObligationData.unshift(this.autoDataSource.ObligationData.splice(firstItemIndex, 1)[0]);
                this.entity.statementIdData = this.getItemDataFromContainer(this.autoDataSource.ObligationData, this.entity.statementId);
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                return;
            }
            if (this.versionId) {
                this.entity.versionId = this.versionId;
                if (this.level == 'E')
                    this.entity.displayExpression = 10;
                else {
                    if (this.level == 'M')
                        this.entity.displayExpression = 11;
                    else
                        this.entity.displayExpression = 1;
                }
                this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, versionId: this.versionId, displayExpression: this.entity.displayExpression, minMaxId: this.minMaxId }, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.setLocalvariables(result.json().entity);
                        }
                    })
            }
            else {
                this.getInputfocusElem();
            }
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierExpressionEntity = resultEntity.itemHierExpressionEntity;
        this.getInputfocusElem();
        if (this.entity.itemHierExpressionEntity && this.entity.itemHierExpressionEntity.expressionId && this.entity.itemHierExpressionEntity.expressionId > 0)
            this.entity.flag = this.entity.Flag = this.ActionFlags.Update;
        else {
            this.entity.flag = this.entity.Flag = this.ActionFlags.Add;
            this.entity.itemHierExpressionEntity.expressionId = null;
        }
        this.isLoading = false;
    }

    private onExpressionFunctionChange(value) {
        this.entity.expressionFunctionId = value ? value : null;
        this.entity.expressionFunctionData = this.getItemDataFromContainer(this.autoDataSource.expressionFunctionTypeData, value);
    }

    private onExpressionOperatorChange(value) {
        this.entity.expressionOperatorId = value ? value : null;
        this.entity.expressionOperatorData = this.getItemDataFromContainer(this.autoDataSource.expressionOperatorTypeData, value);
    }

    private onObligationChange(value) {
        this.entity.statementId = value ? value : null;
        this.entity.statementIdData = this.getItemDataFromContainer(this.autoDataSource.ObligationData, value);
    }

    private onClickClear() {
        this.entity.itemHierExpressionEntity.expression = "";
        this.entity.extraStmtIds = this.entity.extraObligations = "";
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.verifyExp()) {
            this.isLoading = true;
            this.disableSaveButton = true;
            this.entity.itemHierExpressionEntity.type = this.level;
            this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.stmtId, expression: this.entity.itemHierExpressionEntity.itemStr.replace(/\+/gi, '%252b') }, this.controllerName).subscribe
                (result => {
                    if (result.json().message.status && result.json().entity.itemHierExpressionEntity) {
                        this.showMessage("The following items are not valid. " + "</br>" + result.json().entity.itemHierExpressionEntity.failedItemCode, UserMessages.showMessageTitle, null);
                        this.isLoading = false;
                    }
                    else {
                        if (this.entity.itemHierExpressionEntity.expression && this.entity.itemHierExpressionEntity.expression.trim()) {
                            if (this.entity.itemHierExpressionEntity.itemStr) {
                                this.entity.itemHierExpressionEntity.expressionItem = this.entity.itemHierExpressionEntity.itemStr.split(this.entity.statementId.toString() + '.').join('');
                                this.entity.itemHierExpressionEntity.expressionItem = this.entity.itemHierExpressionEntity.expressionItem.slice(0, this.entity.itemHierExpressionEntity.expressionItem.lastIndexOf('|'));
                            }
                            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                                this.message = result.json();
                                if (this.message.status) {
                                    this.onSaveSuccess.emit(this.message);
                                }
                                else {
                                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                                    this.disableSaveButton = false;
                                }
                                this.disableSaveButton = false;
                                this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                        }
                        else {
                            this.entity.itemHierExpressionEntity.expression = null;
                            this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                                this.message = result.json();
                                if (this.message.status) {
                                    this.onSaveSuccess.emit(this.message);
                                }
                                else {
                                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                                    this.disableSaveButton = false;
                                }
                                this.disableSaveButton = false;
                                this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                        }
                    }
                });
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
        this.entity.itemHierExpressionEntity.expression = oField.value;
        this.getInputfocusElem();
    }

    private onApplyClick(type, oField) {
        var text: string = '';
        var fieldValue: string = oField.value;
        if (type === "I")
            text = 'GL.' + (this.entity.expItemCode ? this.entity.expItemCode : ' ');
        else {
            text = this.entity.statementId != this.stmtId ? (this.entity.statementIdData + '.' + (this.entity.expStatementItemCode ? this.entity.expStatementItemCode : ' ')) : (this.entity.expStatementItemCode ? this.entity.expStatementItemCode : ' ');
            if (this.entity.statementId != this.stmtId) {
                this.entity.extraStmtIds = this.entity.extStmtId + this.entity.statementId + '|';
                this.entity.extraObligations = this.entity.extObligation + this.entity.statementIdData + '|';
            }
        }
        if (fieldValue.search(/SUM/i) != -1 || fieldValue.search(/MIN/i) != -1 || fieldValue.search(/MAX/i) != -1 || fieldValue.search(/INTEGER/i) != -1)
            text = text + ",";
        this.insertAtCaret(oField, text);
        this.storeCaret(oField);
    }

    private storeCaret(oField) {
        if (oField.selectionStart || oField.selectionStart == '0') {
            this.caretPosition = oField.selectionStart;
        }
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "S":
                this.entity.expStatementItemCode = null;
                break;
            case "I":
                this.entity.expItemCode = null;
                break;
            default: break;
        }
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "S":
                this.entity.expStatementItemCode = e.dataItem.statementItemCode.trim();
                break;
            case "I":
                this.entity.expItemCode = e.dataItem.itemCode.trim();
                break;

            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onVerifyClick() {
        if (this.verifyExp()) {
            if (this.entity.itemHierExpressionEntity.itemStr) {
                this.disableSaveButton = true;
                this.isLoading = true;
                this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.stmtId, expression: this.entity.itemHierExpressionEntity.itemStr.replace(/\+/gi, '%252b') }, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status && result.json().entity.itemHierExpressionEntity)
                            this.showMessage("The following items are not valid. " + "</br>" + result.json().entity.itemHierExpressionEntity.failedItemCode, UserMessages.showMessageTitle, null);
                        else
                            this.showMessage("No Errors found in the expression");
                        this.disableSaveButton = false;
                        this.isLoading = false;
                    }, errData => { this.isLoading = false; this.disableSaveButton = false; });
            }
            else
                this.showMessage("No Errors found in the expression");
        }
    }

    private trimbracespaces(strExpr) {
        let intI = 0;
        while (intI < strExpr.length) {
            let ch = strExpr.substr(intI, 1);
            switch (ch) {
                case "(":
                case ")":
                    for (let intBraceCtr = intI + 1; intBraceCtr < strExpr.length; intBraceCtr++) {
                        if (strExpr.substr(intBraceCtr - 1, 1).trim() != "") {
                            if (strExpr.substr(intBraceCtr - 1, 1).trim() == ch) {
                                let strTmp1 = strExpr.substr(0, intI + 1);
                                let strTmp2 = strExpr.substr(intBraceCtr, strExpr.length);
                                strExpr = strTmp1 + strTmp2 + " ";
                                let intTmpCnt = (intBraceCtr - intI) - 1;
                                if (intTmpCnt > 0)
                                    intI = intI + intTmpCnt;
                                break;
                            }
                            else
                                break;
                        }
                    }
            }
            intI = intI + 1;
        }
        return strExpr;
    }

    private verifyExp() {
        //if (!this.entity.itemHierExpressionEntity.expression || (this.entity.itemHierExpressionEntity.expression && this.entity.itemHierExpressionEntity.expression.trim() == ""))
        //    return false;
        let functionArr = [];
        let VariableArr = [];
        let OperatorArr = [];
        let LPerenArr = [];
        let RPerenArr = [];
        let ConjunctionArr = [];
        let OperandArr = [];
        functionArr[0] = "notused"
        VariableArr[0] = "notused"
        OperatorArr[0] = "notused"
        LPerenArr[0] = "notused"
        RPerenArr[0] = "notused"
        ConjunctionArr[0] = "notused"
        OperandArr[0] = "notused"
        this.entity.itemHierExpressionEntity.expression = this.trimbracespaces(this.entity.itemHierExpressionEntity.expression);
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.replace("  ", " ").replace("  ", " ");
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trim();
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + " ";
        if (this.entity.itemHierExpressionEntity.expression.indexOf(",") > -1) {
            let tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(",");
            this.entity.itemHierExpressionEntity.expression = "";
            for (let intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1)
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " , ";
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        if (this.entity.itemHierExpressionEntity.expression.indexOf("(") > -1) {
            let tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split("(");
            this.entity.itemHierExpressionEntity.expression = "";
            for (let intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1) {
                    if (this.entity.itemHierExpressionEntity.expression == "")
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trimRight() + tmpexprarray[intI].trim() + " ( ";
                    else
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ( ";
                }
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        if (this.entity.itemHierExpressionEntity.expression.indexOf(")") > -1) {
            let tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(")");
            this.entity.itemHierExpressionEntity.expression = "";
            for (let intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1) {
                    if (this.entity.itemHierExpressionEntity.expression == "")
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trimRight() + tmpexprarray[intI].trim() + " ) ";
                    else
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ) ";
                }
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.replace("  ", " ").replace("  ", " ");
        if (this.entity.itemHierExpressionEntity.expression.split('(').length != this.entity.itemHierExpressionEntity.expression.split(')').length) {
            this.showMessage("Opening braces and Closing braces do not match");
            return false;
        }
        let exprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(" ");
        let blnOpenPeren = false;
        let blnLperenExists = false;
        let breakFor = false;
        for (let intI = 0; intI < exprarray.length && !breakFor; intI++) {
            switch (exprarray[intI].trim().toUpperCase()) {
                case "IF":
                case "THEN":
                case "ELSE":
                case "TODAY":
                case "CURRENT_PERIOD":
                case "CURRENT_MONTH":
                case "MONTH":
                case "DAY":
                case "YEAR":
                    if (functionArr.join(",").indexOf(exprarray[intI].trim().toUpperCase()) > -1) {
                        this.showMessage(exprarray[intI].trim().toUpperCase() + " should be only once in the expression");
                        return false;
                    }
                    functionArr[functionArr.length] = exprarray[intI].trim().toUpperCase();
                    let blnPrev = "FUNC";
                    break;
                case "+":
                case "-":
                case "*":
                case "/":
                case "=":
                case ">":
                case "<":
                case ">=":
                case "<=":
                case "!=":
                    OperatorArr[OperatorArr.length] = exprarray[intI];
                    if (blnPrev == "FUNC" && functionArr[functionArr.length - 1] != "TODAY" && functionArr[functionArr.length - 1] != "CURRENT_PERIOD" && functionArr[functionArr.length - 1] != "CURRENT_MONTH") {
                        this.showMessage(functionArr[functionArr.length - 1] + " has to be followed by a variable");
                        return false;
                    }
                    blnPrev = "OPR";
                    break;
                case "AND":
                case "OR":
                    ConjunctionArr[ConjunctionArr.length] = exprarray[intI];
                    blnPrev = "CONJ";
                    OperatorArr[OperatorArr.length] = "blank";
                    functionArr[functionArr.length] = "blank";
                    break;
                default:
                    if (exprarray[intI].substr(0, 1) == "(") {
                        LPerenArr[LPerenArr.length] = exprarray[intI];
                        RPerenArr[RPerenArr.length] = "blank";
                        functionArr[functionArr.length] = "blank";
                        ConjunctionArr[ConjunctionArr.length] = "blank";
                        blnPrev = "lperen";
                        blnOpenPeren = true;
                        blnLperenExists = true;
                    }
                    else if (exprarray[intI].substr(0, 1) == ")") {
                        RPerenArr[RPerenArr.length] = exprarray[intI];
                        blnOpenPeren = false;
                        if (functionArr.join(",").indexOf("IF") > -1) {
                            if (intI + 1 <= exprarray.length) {
                                if (exprarray[intI + 1] == "+" || exprarray[intI + 1] == "-" || exprarray[intI + 1] == "*" || exprarray[intI + 1] == "/" || exprarray[intI + 1] == "=" || exprarray[intI + 1] == ">" || exprarray[intI + 1] == "<" || exprarray[intI + 1] == ">=" || exprarray[intI + 1] == "<=" || exprarray[intI + 1] == "!=") {
                                    functionArr[functionArr.length] = "blank";
                                    LPerenArr[LPerenArr.length] = "blank";
                                    RPerenArr[RPerenArr.length] = "blank";
                                }
                            }
                        }
                        blnPrev = "rperen";
                    }
                    else if (exprarray[intI].trim().toUpperCase() == "SUM" || exprarray[intI].trim().toUpperCase() == "MIN" || exprarray[intI].trim().toUpperCase() == "MAX" || exprarray[intI].trim().toUpperCase() == "TODAY") {
                        functionArr[0] = "notused";
                        functionArr[1] = exprarray[intI].trim().toUpperCase();
                        let stractualexpr = exprarray.join(" ");
                        let intStartPerenPos = 0;
                        let intEndPerenPos = 0;
                        for (let intpostion = 0; intpostion < stractualexpr.trim().length; intpostion++) {
                            if (stractualexpr.substr(intpostion, 1) == "(") {
                                LPerenArr[LPerenArr.length] = "(";
                                intStartPerenPos = intpostion + 1;
                            }
                            else if (stractualexpr.substr(intpostion, 1) == ")")
                                intEndPerenPos = intpostion;
                        }
                        let strSumvars = stractualexpr.substr(intStartPerenPos, Math.abs(intEndPerenPos - intStartPerenPos))
                        strSumvars = strSumvars.trim().split(",");
                        VariableArr[0] = "notused";
                        for (let intCtr = 0; intCtr < strSumvars.length; intCtr++) {
                            if (strSumvars[intCtr]) {
                                VariableArr[intCtr + 1] = strSumvars[intCtr].trim();
                                RPerenArr[RPerenArr.length] = "blank";
                                ConjunctionArr[ConjunctionArr.length] = ",";
                                RPerenArr[RPerenArr.length] = ")";
                            }
                        }
                        breakFor = true;
                    }
                    else {
                        if (exprarray[intI].trim().toUpperCase() != "INTEGER") {
                            VariableArr[VariableArr.length] = exprarray[intI];
                            blnPrev = "VAR"
                            if (blnOpenPeren) {
                                if (exprarray[intI + 1].substr(0, 1) != ")")
                                    RPerenArr[RPerenArr.length] = "blank";
                                if (exprarray[intI + 1].substr(0, 1) != "(")
                                    RPerenArr[RPerenArr.length] = "blank";
                            }
                        }
                    }
                    break;
            }
        }
        let itemStr = "";
        let curobnbr = "";
        for (let intI = 1; intI < VariableArr.length; intI++) {
            if ((isNaN(VariableArr[intI])) && (!this.validateDate(VariableArr[intI])) && (VariableArr[intI] != "blank")) {
                if (VariableArr[intI].indexOf(".") < 0)
                    VariableArr[intI] = this.stmtId + "." + VariableArr[intI];
                else {
                    curobnbr = VariableArr[intI].substr(0, VariableArr[intI].indexOf("."));
                    if (curobnbr != "GL") {
                        let extobnbr = this.entity.extraObligations.split("|");
                        let extstmtid = this.entity.extraStmtIds.split("|");
                        for (let intJ = 0; intJ < extobnbr.length; intJ++) {
                            if (curobnbr.trim() == extobnbr[intJ].trim()) {
                                let curstmtid = extstmtid[intJ];
                                VariableArr[intI] = curstmtid + "." + VariableArr[intI].substr(VariableArr[intI].indexOf("."), VariableArr[intI].length);
                                break;
                            }
                        }
                    }
                }
                if (itemStr.toUpperCase().indexOf(VariableArr[intI].toUpperCase() + "|") < 0)
                    itemStr = itemStr + VariableArr[intI] + "|";
            }
        }
        this.entity.itemHierExpressionEntity.itemStr = itemStr;
        let itmstrtmp = itemStr.split("|");
        for (let intitmtmp = 0; intitmtmp < itmstrtmp.length; intitmtmp++) {
            let actitm = itmstrtmp[intitmtmp].split(".");
            if (actitm.length >= 1) {
                if (actitm[1] && actitm[1].trim().toUpperCase() == this.itemCode.trim().toUpperCase()) {
                    this.showMessage("An item cannot refer to itself in the expression");
                    return false;
                }
            }
        }
        let maxVal = functionArr.length - 1;
        let tmpVal = VariableArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal
        tmpVal = OperatorArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal
        tmpVal = ConjunctionArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal
        let strFunc = "";
        let strVar = "";
        let strOpr = "";
        let strOprnd = "";
        let strConjunc = "";
        let strline = "";
        let strLPeren = "";
        let nextfuncval = "";
        let nextrperenval = "";
        let strRPeren = "";
        let strPeren = "";
        let exprlineinfo = new Array(maxVal + 1);
        for (let i = 0; i < maxVal + 1; i++)
            exprlineinfo[i] = new Array(7);
        let intoprctr = 1;
        for (let intI = 1; intI < maxVal + 1; intI++) {
            if (intI < functionArr.length)
                strFunc = functionArr[intI];
            else
                strFunc = "blank";
            if (intI < LPerenArr.length)
                strLPeren = LPerenArr[intI];
            else
                strLPeren = "blank";
            if (intI < VariableArr.length) {
                strVar = VariableArr[intI];
                if (!isNaN(VariableArr[intI]) || this.validateDate(VariableArr[intI])) {
                    OperandArr[intI] = strVar;
                    strVar = "blank";
                }
                else {
                    if (intoprctr < OperatorArr.length) {
                        if (intI + 1 < functionArr.length)
                            nextfuncval = functionArr[intI + 1].trim().toUpperCase();
                        else
                            nextfuncval = "BLANK";
                        if (intI < functionArr.length) {
                            if (intI < RPerenArr.length)
                                nextrperenval = RPerenArr[intI].trim().toUpperCase();
                            else
                                nextrperenval = "BLANK";
                        }
                        if ((nextfuncval == "BLANK") && (nextrperenval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if ((nextrperenval != "BLANK") && (nextfuncval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1
                        }
                    }
                    else
                        strOpr = "blank";
                }
            }
            else
                strVar = "blank";

            if (intI < OperandArr.length) {
                strOprnd = OperandArr[intI] ? OperandArr[intI] : "blank";
                if (strOpr == "") {
                    if (intoprctr < OperatorArr.length) {
                        if (intI + 1 < functionArr.length) {
                            nextfuncval = functionArr[intI + 1].trim().toUpperCase();
                        }
                        if (intI < functionArr.length) {
                            if (intI < RPerenArr.length)
                                nextrperenval = RPerenArr[intI].trim().toUpperCase();
                            else
                                nextrperenval = "blank";
                        }
                        if ((nextfuncval == "BLANK") && (nextrperenval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if ((nextrperenval != "BLANK") && (nextfuncval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if (strVar == "blank" && strline == "") {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else
                            strOpr = "blank";
                    }
                }
                else
                    strOprnd = "blank";
            }
            if (intI < RPerenArr.length)
                strRPeren = RPerenArr[intI];
            else
                strRPeren = "blank";
            if (intI < ConjunctionArr.length)
                strConjunc = ConjunctionArr[intI];
            else
                strConjunc = "blank";

            strline = strline + strFunc.toUpperCase() + "|" + strLPeren + "|" + strVar + "|" + strOpr + "|" + strOprnd.toUpperCase() + "|" + strRPeren + "|" + strConjunc.toUpperCase() + "|~";
            exprlineinfo[intI][0] = strFunc;
            exprlineinfo[intI][1] = strPeren;
            exprlineinfo[intI][2] = strVar;
            exprlineinfo[intI][3] = strOpr;
            exprlineinfo[intI][4] = strOprnd;
            exprlineinfo[intI][5] = strRPeren;
            exprlineinfo[intI][6] = strConjunc;
            strFunc = "";
            strVar = "";
            strOpr = "";
            strOprnd = "";
            strConjunc = "";
        }
        let variablecount = 0;
        let operatorcount = 0;
        for (let intI = 1; intI < exprlineinfo.length; intI++) {
            if (exprlineinfo[intI][2] != "blank")
                variablecount = variablecount + 1;
            if (exprlineinfo[intI][3] != "blank")
                operatorcount = operatorcount + 1;
        }
        if (exprlineinfo[1][0].trim().toUpperCase() != "SUM" && exprlineinfo[1][0].trim().toUpperCase() != "MIN" && exprlineinfo[1][0].trim().toUpperCase() != "MAX" && exprlineinfo[1][0].trim().toUpperCase() != "TODAY" && exprlineinfo[1][0].trim().toUpperCase() != "INTEGER") {
            if (variablecount != 0 && operatorcount == 0) {
                this.showMessage("Operators missing in the expression");
                return false;
            }
        }
        let blnThenFound = false;
        let blnifExists = false;
        if (functionArr.length > 0) {
            if (functionArr[1] && functionArr[1].toUpperCase() == "IF") {
                blnifExists = true;
                for (let intI = 1; intI < functionArr.length; intI++) {
                    if (functionArr[intI].trim().toUpperCase() == "THEN")
                        blnThenFound = true;
                    if (!blnThenFound && functionArr[intI].toUpperCase() == "ELSE") {
                        this.showMessage("ELSE has to come after THEN");
                        return false;
                    }
                }
                if (OperatorArr.length == 1) {
                    this.showMessage("Operators are missing in the expression");
                    return false;
                }

            }
        }
        if (blnifExists && !blnThenFound) {
            this.showMessage("IF has to be accompanied by a THEN");
            return false;
        }
        let tmpexprstr = this.entity.itemHierExpressionEntity.expression;
        if (VariableArr.length == 1 && tmpexprstr.indexOf("TODAY") < 0 && tmpexprstr.indexOf("CURRENT_PERIOD") < 0 && tmpexprstr.indexOf("CURRENT_MONTH") < 0) {
            this.showMessage("An Expression has to have atleast one item");
            return false;
        }
        if (tmpexprstr.indexOf("CURRENT_MONTH") < 0 && tmpexprstr.indexOf("MONTH") > -1) {
            if (!this.validate_date("MONTH", tmpexprstr))
                return false;
        }
        if (tmpexprstr.indexOf("TODAY") < 0) {
            if (!this.validate_date("DAY", tmpexprstr))
                return false;
        }
        if (!this.validate_date("YEAR", tmpexprstr))
            return false;
        return true;
    }

    private validate_date(date_type, tmpexprstr) {
        let search_len;
        search_len = date_type.length;
        let start_pos = tmpexprstr.trim().indexOf(date_type)
        if (start_pos > -1) {
            if (start_pos == 0) {
                this.showMessage(date_type + " () cannot be used in the start of the expression");
                return false;
            }
            if (tmpexprstr.substr(start_pos - 2, 1) != "+" && tmpexprstr.substr(start_pos - 2, 1) != "-") {
                this.showMessage("Operator(+,-) missing between item and " + date_type + " ()");
                return false;
            }
            let tmpstr = tmpexprstr.substr(start_pos + search_len + 3, 7);
            let end_pos = tmpstr.indexOf(")");
            if (end_pos > -1) {
                if (tmpexprstr.substr(start_pos + search_len + 3, end_pos - 1).trim().length > 3 || tmpexprstr.substr(start_pos + search_len + 3, end_pos - 1).trim().length == 0) {
                    this.showMessage("Date increment should range between 1 to 999");
                    return false;
                }
            }
            if (tmpexprstr.substr(start_pos + search_len, 1) != " ") {
                this.showMessage("There has to be a space between " + date_type + " and open bracket");
                return false;
            }
            if (tmpexprstr.substr(start_pos + search_len, 2) != " (") {
                this.showMessage(date_type + " has to be entered as " + date_type + " ( # )");
                return false;
            }
            if (tmpstr.indexOf(")") < 0) {
                this.showMessage(date_type + " has to be entered as " + date_type + " ( # ). \')\' missing");
                return false;
            }
        }
        return true;
    }
}

class Entity {
    statementId: number;
    nodeType: string = "Expression";
    expressionFunctionId: string;
    expressionFunctionData: string;
    expressionOperatorId: string;
    expressionOperatorData: string;
    expStatementItemCode: string;
    expItemCode: string;
    itemHierExpressionEntity: any = new ItemHierExpressionEntity();
}

class ItemHierExpressionEntity {
    statementId: number;
    statementIdData: string;
    expressionId: number;
    expression: string;
    type: string;
}

class AutoDataSource {
    expressionOperatorTypeData: Array<ItemData> = [];
    ObligationData: Array<ItemData> = [];
    expressionFunctionTypeData: Array<ItemData> = [
        { itemValue: "IF", itemData: "IF" },
        { itemValue: "THEN", itemData: "THEN" },
        { itemValue: "ELSE", itemData: "ELSE" },
        { itemValue: "SUM ( ) ", itemData: "SUM" },
        { itemValue: "MIN ( ) ", itemData: "MIN" },
        { itemValue: "MAX ( ) ", itemData: "MAX" },
        { itemValue: "INTEGER ( ) ", itemData: "INTEGER" },
        { itemValue: "TODAY", itemData: "TODAY" },
        { itemValue: "CURRENT_PERIOD", itemData: "CURRENT PERIOD" },
        { itemValue: "CURRENT_MONTH", itemData: "CURRENT MONTH" },
        { itemValue: "DAY ( ) ", itemData: "DAY" },
        { itemValue: "MONTH ( ) ", itemData: "MONTH" },
        { itemValue: "YEAR ( ) ", itemData: "YEAR" }];
}