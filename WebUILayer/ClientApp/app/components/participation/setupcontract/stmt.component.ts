import { Component, ViewContainerRef, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataComplex, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmt',
    templateUrl: './stmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private controls: EnableDisableControls

    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();


    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.controls = new EnableDisableControls();
        this.controllerName = 'SetupContract';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutoComplete();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.entity.nodeType = this.calledFrom == 'S' ? 'ST' :selectedNode.nodeType;
        this.entity.nodeId = this.calledFrom == 'S' ? selectedSetupStmtNode.nodeId1: selectedNode.nodeId;
        this.entity.nodeId1 = this.calledFrom == 'S' ? selectedSetupStmtNode.nodeId1 :selectedNode.nodeId1;
        this.entity.stmtEntity.contractNumber = this.entity.contractId = selectedContractGroup.contractId;
        this.entity.stmtEntity.contractGroupNumber = this.entity.groupId = selectedContractGroup.groupId;
        this.entity.stmtEntity.contractTypeOverride = this.entity.contractType = selectedContractGroup.contractType;
        this.entity.stmtEntity.obligationNumber = this.entity.contractNumber = selectedContractGroup.contractNumber;
        this.entity.stmtEntity.propertyTitleOverride = this.entity.contractGroupName = selectedContractGroup.contractGroupName;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: this.entity.groupId, itemValue: this.entity.contractId }, ApiActionName.GetContractExhibList),
            this.autoservice.GetListItemData({ ItemData: 'STMT_CATEGORY', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ itemData: 'STMT_PACKAGE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({}, ApiActionName.GetFeeTemplateList),
            this.autoservice.GetListItemData({ ItemData: 'STMT_ACTIVITY', itemValue: '2' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: this.mode == "Add" ? null : this.entity.nodeId, itemValue: this.entity.contractId }, ApiActionName.GetStmtTriggerList),
            this.autoservice.GetListItemData({ "groupid": this.entity.groupId, "stmtid": this.mode == "Add" ? null : this.entity.nodeId, "limitind": this.entity.contractType == "Net Proceeds" ? "1" : "0", "exhibitstmtid": this.entity.stmtEntity.exhibitStatementNumber ? this.entity.stmtEntity.exhibitStatementNumber : null }, ApiActionName.GetLikeStmtList),
            this.autoservice.GetListItemData({ ItemData: 'FONT', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FONT_STYLE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FONT COLOR', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'POINT_SIZE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'HORIZ_ALIGN', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'VERT_ALIGN', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'STMT_TYPE', itemValue: '2' }, ApiActionName.GetMarketSystemCodeDescriptionList)
        ]
        ).subscribe(results => {
            this.autoDataSource.contractExhibitList = results[0].json();
            this.autoDataSource.categoryList = results[1].json();
            this.autoDataSource.stmtPackageList = results[2].json();
            this.autoDataSource.feeTemplateList = results[3].json();
            this.autoDataSource.activityCodeList = results[4].json();
            this.autoDataSource.triggeringStmtList = results[5].json();
            this.autoDataSource.likeStmtList = results[6].json();
            this.autoDataSource.fontFamilyList = results[7].json();
            this.autoDataSource.fontStyleList = results[8].json();
            this.autoDataSource.fontColorList = results[9].json();
            this.autoDataSource.pointSizeList = results[10].json();
            this.autoDataSource.horizontalList = results[11].json();
            this.autoDataSource.verticalList = results[12].json();
            this.autoDataSource.stmtTypeList = results[13].json();
            this.entity.stmtEntity.selectedFontData = this.getFirstItemDataFromContainer(this.autoDataSource.fontFamilyList);
            this.entity.stmtEntity.fontCode = this.getFirstItemValueFromContainer(this.autoDataSource.fontFamilyList);
            this.entity.stmtEntity.fontStyleCode = this.getItemValue(this.autoDataSource.fontStyleList, this.entity.stmtEntity.selectedFontStyleData, null);
            this.entity.stmtEntity.selectedFontColorData = this.getFirstItemDataFromContainer(this.autoDataSource.fontColorList);
            this.entity.stmtEntity.fontColorCode = this.getFirstItemValueFromContainer(this.autoDataSource.fontColorList);
            this.entity.stmtEntity.fontSizeCode = this.getItemValue(this.autoDataSource.pointSizeList, this.entity.stmtEntity.selectedPointSizeData, null);
            this.autoDataSource.feeTemplateList.forEach((d) => {
                if (d.sort) {
                    this.entity.stmtEntity.feeTemplateId = d.itemValue;
                    this.entity.stmtEntity.selectedFeeTemplateData = d.itemData;
                }
            });
            this.entity.stmtEntity.selectedStatementPackageData = this.getFirstItemDataFromContainer(this.autoDataSource.stmtPackageList);
            this.entity.stmtEntity.statementPackageCode = this.getFirstItemValueFromContainer(this.autoDataSource.stmtPackageList);
            if (this.mode != "Add") {
                forkJoin([
                    this.autoservice.GetListItemData({ ItemData: this.mode == "Add" ? null : this.entity.nodeId, itemValue: this.entity.contractId }, ApiActionName.GetStmtTriggerList),
                    this.autoservice.GetListItemData({ "groupid": this.entity.groupId, "stmtid": this.mode == "Add" ? null : this.entity.nodeId, "limitind": this.entity.contractType == "Net Proceeds" ? "1" : "0", "exhibitstmtid": this.entity.stmtEntity.exhibitStatementNumber ? this.entity.stmtEntity.exhibitStatementNumber : null }, ApiActionName.GetLikeStmtList),
                    this.service.SearchDataForDetail({ groupId: this.entity.groupId, contractId: this.entity.contractId, nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName)
                ]
                ).subscribe(results => {
                    this.autoDataSource.triggeringStmtList = results[0].json();
                    this.autoDataSource.likeStmtList = results[1].json();
                    this.bindDetailRecord(results[2]);
                }, errData => { this.isLoading = false });
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindDetailRecord(result) {
        if (result.json().message.status) {
            this.entity.stmtEntity = result.json().entity.stmtEntity;
            this.setLocalvariables(result.json().entity)
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onClickSave() {
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private checkFormValid(): boolean {
        if (this.entity.stmtEntity.multiProductIndicator)
            return (!this.entity.stmtEntity.statementDescription || !this.entity.stmtEntity.feeTemplateId || !this.entity.stmtEntity.statementCategoryCode || !this.entity.stmtEntity.statementActivityCode
                || !this.entity.stmtEntity.netGrossIndicator || !this.entity.stmtEntity.productsPerPage || !this.entity.stmtEntity.statementPackageCode || this.disableSaveButton);
        else
            return (!this.entity.stmtEntity.statementDescription || !this.entity.stmtEntity.feeTemplateId || !this.entity.stmtEntity.statementCategoryCode || !this.entity.stmtEntity.statementActivityCode
                || !this.entity.stmtEntity.netGrossIndicator || !this.entity.stmtEntity.statementPackageCode || this.disableSaveButton);
    }

    private setLocalvariables(entity) {
        this.entity.stmtEntity.contractGroupNumber = this.entity.groupId;
        this.entity.stmtEntity.contractNumber = this.entity.contractId;
        this.entity.stmtEntity.statementNumber = this.entity.nodeId;
        this.entity.stmtEntity.obligationNumber = this.entity.contractNumber;
        this.entity.statementTypeCode = entity.stmtEntity.statementTypeCode ? entity.stmtEntity.statementTypeCode : null;
        this.entity.stmtEntity.selectedFontData = this.entity.stmtEntity.fontCode ? this.getItemData(this.autoDataSource.fontFamilyList, this.entity.stmtEntity.fontCode, null) : null;
        this.entity.stmtEntity.selectedFontStyleData = this.entity.stmtEntity.fontStyleCode ? this.getItemData(this.autoDataSource.fontStyleList, this.entity.stmtEntity.fontStyleCode, null) : null;
        this.entity.stmtEntity.selectedFontColorData = this.entity.stmtEntity.fontColorCode ? this.getItemData(this.autoDataSource.fontColorList, this.entity.stmtEntity.fontColorCode, null) : null;
        this.entity.stmtEntity.selectedPointSizeData = this.entity.stmtEntity.fontSizeCode ? this.getItemData(this.autoDataSource.pointSizeList, this.entity.stmtEntity.fontSizeCode, null) : null;
        this.entity.stmtEntity.selectedHorizontalData = this.entity.stmtEntity.horizontalAlignmentCode ? this.getItemData(this.autoDataSource.horizontalList, this.entity.stmtEntity.horizontalAlignmentCode, null) : null;
        this.entity.stmtEntity.selectedVerticalData = this.entity.stmtEntity.verticalAlignmentCode ? this.getItemData(this.autoDataSource.verticalList, this.entity.stmtEntity.verticalAlignmentCode, null) : null;
        this.entity.stmtEntity.selectedFeeTemplateData = this.entity.stmtEntity.feeTemplateId ? this.getItemData(this.autoDataSource.feeTemplateList, this.entity.stmtEntity.feeTemplateId, null) : null;
        this.entity.stmtEntity.selectedCategoryData = this.entity.stmtEntity.statementCategoryCode ? this.getItemData(this.autoDataSource.categoryList, this.entity.stmtEntity.statementCategoryCode, null) : null;
        this.entity.stmtEntity.selectedActivityCodeData = this.entity.stmtEntity.statementActivityCode ? this.getItemData(this.autoDataSource.activityCodeList, this.entity.stmtEntity.statementActivityCode, null) : null;
        this.entity.stmtEntity.selectedtriggerStatementData = this.entity.stmtEntity.triggerStatementId ? this.getItemData(this.autoDataSource.triggeringStmtList, this.entity.stmtEntity.triggerStatementId, null) : null;
        this.entity.stmtEntity.exhibitStatementNumber = entity.stmtEntity.exhibitStatementNumber;
        this.entity.stmtEntity.selectedLikeData = this.entity.stmtEntity.likeStatementId ? this.getItemData(this.autoDataSource.likeStmtList, this.entity.stmtEntity.likeStatementId, null) : null;
        this.entity.stmtEntity.selectedcontractExhibitData = this.entity.stmtEntity.exhibitStatementNumber ? this.getItemData(this.autoDataSource.contractExhibitList, this.entity.stmtEntity.exhibitStatementNumber, null) : null;
        entity.stmtEntity.disableProrateIndicator == 'Y' ? this.controls.disableProrateIndicator = true : this.controls.disableProrateIndicator = false;
        this.entity.contractNumber.slice(0, 1) != 'T' ? this.entity.stmtEntity.disableEpisodeCount = true : this.entity.stmtEntity.disableEpisodeCount = false;
        this.entity.stmtEntity.selectedStatementPackageData = this.entity.stmtEntity.statementPackageCode ? this.getItemData(this.autoDataSource.stmtPackageList, this.entity.stmtEntity.statementPackageCode, 'Default') : 'Default';
        this.enableDisableFixedFields(this.entity.stmtEntity.selectedCategoryData);
        this.getInputfocusElem();
    }

    private onContractExhibitChange(value) {
        this.entity.stmtEntity.exhibitStatementNumber = value ? value : null;
        this.entity.stmtEntity.selectedcontractExhibitData = value ? this.getItemData(this.autoDataSource.contractExhibitList, value, null) : null;
        if (this.mode == 'Add') {
            this.entity.stmtEntity.exhibitStatementNumber = value ? value : null;
            this.isLoading = true;
            this.autoservice.GetListItemData({ "groupid": this.entity.groupId, "stmtid": this.mode == "Add" ? null : this.entity.nodeId, "limitind": this.entity.contractType == "Net Proceeds" ? "1" : "0", "exhibitstmtid": this.entity.stmtEntity.exhibitStatementNumber ? this.entity.stmtEntity.exhibitStatementNumber : null }, ApiActionName.GetLikeStmtList).subscribe
                (results => {
                    this.autoDataSource.likeStmtList = results.json();
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
        }
    }

    private onFeeTemplateChange(value) {
        this.entity.stmtEntity.feeTemplateId = value ? value : null;
        this.entity.stmtEntity.selectedFeeTemplateData = value ? this.getItemData(this.autoDataSource.feeTemplateList, value, null) : null;
    }

    private onCategoryChange(value) {
        this.entity.stmtEntity.statementCategoryCode = value ? value : null;
        this.entity.stmtEntity.selectedCategoryData = value ? this.getItemData(this.autoDataSource.categoryList, value, null) : null;
        this.enableDisableFixedFields(this.entity.stmtEntity.selectedCategoryData);
    }

    private onActivityCodeChange(value) {
        this.entity.stmtEntity.statementActivityCode = value ? value : null;
        this.entity.stmtEntity.selectedActivityCodeData = value ? this.getItemData(this.autoDataSource.activityCodeList, value, null) : null;
    }

    private onTriggerStatementDataChange(value) {
        this.entity.stmtEntity.triggerStatementId = value ? value : null;
        this.entity.stmtEntity.selectedtriggerStatementData = value ? this.getItemData(this.autoDataSource.triggeringStmtList, value, null) : null;
        this.controls.disableProrateIndicator = (value && this.autoDataSource.triggeringStmtList.length > 0) ? (this.autoDataSource.triggeringStmtList.find(i => i.itemValue == value).itemAbbreviation == 'Y' ? false : true) : true;
    }

    private onFontChange(value) {
        this.entity.stmtEntity.fontCode = value ? value : null;
        this.entity.stmtEntity.selectedFontData = value ? this.getItemData(this.autoDataSource.fontFamilyList, value, null) : null;
    }

    private onPointSizeChange(value) {
        this.entity.stmtEntity.fontSizeCode = value ? value : null;
        this.entity.stmtEntity.selectedPointSizeData = value ? this.getItemData(this.autoDataSource.pointSizeList, value, null) : null;
    }

    private onFontStyleChange(value) {
        this.entity.stmtEntity.fontStyleCode = value ? value : null;
        this.entity.stmtEntity.selectedFontStyleData = value ? this.getItemData(this.autoDataSource.fontStyleList, value, null) : null;
    }

    private onHorizontalChange(value) {
        this.entity.stmtEntity.horizontalAlignmentCode = value ? value : null;
        this.entity.stmtEntity.selectedHorizontalData = value ? this.getItemData(this.autoDataSource.horizontalList, value, null) : null;
    }

    private onFontColorChange(value) {
        this.entity.stmtEntity.fontColorCode = value ? value : null;
        this.entity.stmtEntity.selectedFontColorData = value ? this.getItemData(this.autoDataSource.fontColorList, value, null) : null;
    }

    private onVerticalChange(value) {
        this.entity.stmtEntity.verticalAlignmentCode = value ? value : null;
        this.entity.stmtEntity.selectedVerticalData = value ? this.getItemData(this.autoDataSource.verticalList, value, null) : null;
    }

    private onStatementPackageChange(value) {
        this.entity.stmtEntity.statementPackageCode = value ? value : null;
        this.entity.stmtEntity.selectedStatementPackageData = value ? this.getItemData(this.autoDataSource.stmtPackageList, value, null) : null;
    }

    private onLikeStatementChange(value) {
        this.entity.stmtEntity.likeStatementId = value ? value : null;
        this.entity.stmtEntity.selectedLikeData = value ? this.getItemData(this.autoDataSource.likeStmtList, value, null) : null;
    }

    private enableDisableFixedFields(value: string) {
        this.controls = new EnableDisableControls();
        if (this.entity.stmtEntity.netGrossIndicator == 'N' && value == 'Breakeven')
            this.controls.disableBreakEvenIndicator = false;
        else if (this.entity.stmtEntity.netGrossIndicator == 'G' || value != 'Breakeven') {
            this.entity.stmtEntity.breakEvenIndicator = null;
            this.entity.stmtEntity.roll3rdPartyIndicator = false;
            this.controls.disableBreakEvenIndicator = true;
        }
        if (this.entity.stmtEntity.netGrossIndicator == 'G' && value == 'Breakeven') {
            this.controls.disableTriggerStatement = false;
        }
        else if (this.entity.stmtEntity.netGrossIndicator == 'N' || value != 'Breakeven') {
            this.onTriggerStatementDataChange(null);
            this.entity.stmtEntity.prorateExpensesIndicator = false;
        }
    }

    private onRdClickNet() {
        this.entity.stmtEntity.netGrossIndicator = 'N';
        this.enableDisableFixedFields(this.entity.stmtEntity.selectedCategoryData);
    }

    private onRdClickGross() {
        this.entity.stmtEntity.netGrossIndicator = 'G';
        this.enableDisableFixedFields(this.entity.stmtEntity.selectedCategoryData);
    }

    private onClickMultiProduct(value) {
        value ? this.entity.stmtEntity.totalColumnVisibleIndicator = true : this.entity.stmtEntity.totalColumnVisibleIndicator = false;
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Deleting a Statement will also delete all the related Items (if any). Want to proceed ?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onRdClickFixed() {
        this.entity.stmtEntity.roll3rdPartyIndicator = false;
    }
}

class Entity {
    flag: any;
    contractId: number;
    groupId: number;
    nodeId: any;
    nodeId1: number;
    nodeType: string;
    statementTypeCode: string;
    contractType: string;
    contractNumber: string;
    contractGroupName: string;
    stmtEntity: StmtEntity = new StmtEntity();
}

class AutoDataSource {
    contractExhibitList: Array<ItemData>;
    categoryList: Array<ItemData>;
    feeTemplateList: Array<ItemDataWithSort>;
    activityCodeList: Array<ItemData>;
    stmtTemplateList: Array<ItemData>;
    triggeringStmtList: Array<ItemDataComplex>;
    likeStmtList: Array<ItemData>;
    fontFamilyList: Array<ItemData>;
    pointSizeList: Array<ItemData>;
    fontStyleList: Array<ItemData>;
    horizontalList: Array<ItemData>;
    fontColorList: Array<ItemData>;
    verticalList: Array<ItemData>;
    stmtPackageList: Array<ItemData>;
    stmtTypeList: Array<ItemData>;
}

class StmtEntity {
    contractGroupNumber: number;
    contractNumber: number;
    statementNumber: number;
    statementSequenceNumber: number;
    statementDescription: string;
    exhibitStatementNumber: number;
    fontCode: number;
    fontStyleCode: number;
    fontColorCode: number;
    fontSizeCode: number;
    horizontalAlignmentCode: number;
    verticalAlignmentCode: number;
    orientationIndicator: number = 1;
    obligationNumber: string;
    selectionIndicator: number = 0;
    feeTemplateId: number;
    statementCategoryCode: number;
    propertyTitleOverride: string;
    existsIndicator: string;
    statementActivityCode: number;
    netGrossIndicator: string;
    triggerStatementId: number;
    likeStatementId: number;
    productIndicator: number = 1;
    adjustmentIndicator: number = 0;
    conversionIndicator: number = 0;
    incrementIndicator: number = 1;
    feeIndicator: number = 1;
    oldObligationNumber: string;
    breakEvenIndicator: string;
    prorateExpensesIndicator: boolean = false;
    paperSizeIndicator: number = 0;
    multiProductIndicator: boolean = false;
    productsPerPage: number;
    multiProductSortIndicator: number = 1;
    roll3rdPartyIndicator: boolean = false;
    contractTypeOverride: string;
    statementNumberIndicator: boolean = false;
    overEpisodeCount: number;
    copyContractIndicator: number = 0;
    reconReportIndicator: boolean = true;
    totalColumnVisibleIndicator: boolean = false;
    drilldownReportIndicator: boolean = true;
    reconReportMultiProductIndicator: boolean = false;
    itd: boolean = true;
    currentPeriod: boolean = false;
    collapse: boolean = false;
    statementPackageCode: number;

    selectedcontractExhibitData: string;
    selectedCategoryData: string;
    selectedFeeTemplateData: string;
    selectedActivityCodeData: string;
    selectedtriggerStatementData: string;
    selectedFontData: string;
    selectedPointSizeData: string = "10";
    selectedFontStyleData: string = "NORMAL";
    selectedHorizontalData: string;
    selectedFontColorData: string;
    selectedVerticalData: string;
    selectedStatementPackageData: string;
    selectedLikeData: string;
    disableEpisodeCount: boolean = false;
}

class EnableDisableControls {
    disableBreakEvenIndicator: boolean = true;
    disableProrateIndicator: boolean = true;
    disableTriggerStatement: boolean = true;
}