import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChild, ElementRef, AfterViewChecked, DoCheck } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, CodesGLItemConstants, GridSelectionMode, TerritaryTypeConstants, TerritoryGroupTypeConstants, TreeNode, TerritoryTypeCodeChar, CopyMoveCodeChar } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions } from 'angular-tree-component';
import { TerritoryCodesComponent } from "../../common/territorycodes.component";

@Component({
    selector: 'financialtblsterritorycodes',
    templateUrl: './financialtblsterritorycodes.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class FinanciaTtblsTerritoryCodesComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private territoryTypeData: Array<ItemData>;
    private territoryLanguageTypeData: Array<ItemData>;
    private validBeginingDate: Date;
    private validEndDate: Date;
    private isOpenedSearch = false;
    private selectedNode: TreeNode;
    private destinationNode: TreeNode;
    private copyOrMove = "C";
    @ViewChild(TerritoryCodesComponent) territoryCodesComponent;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 3;
        this.setTogglePanel(true, false, false);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.disableSaveButton = false;
        if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
            var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.GetWindowAccessForUserRole();
            }
        }
    }

    ngDoCheck() {
        this.territoryCodesComponent.treeViewHeight = this.setTreeViewHeight(185);
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        this.getTerritoryTypeList();
        this.getTerritoryLanguageTypeList();
    }

    private getTerritoryLanguageTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Lang }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryLanguageTypeData = result.json();
        }, errData => { });
    }

    private getTerritoryTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Type }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryTypeData = result.json();
        }, errData => { });
    }

    private insertUpdateTerritoryCodes() {
        this.isLoading = true;
        this.entity.languageCode = this.localvariables.selectedTerritoryLanguageUpdateTypeValue;
        this.entity.territoryTypeCode = this.localvariables.selectedTerritoryTypeUpdateValue;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.territoryCodesComponent.fillTerritoryGroupTypeList();
                this.territoryCodesComponent.reloadTerritoryTypes(this.localvariables.selectedRootNode);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) {
                this.isLoading = false;
            });
    }

    private getFinancialTblsTerritoryDetail(searchTerritoryCodeModel) {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchTerritoryCodeModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.isLoading = false;
                this.setTogglePanel(true, true, false);
                this.localvariables.selectedTerritoryTypeUpdateData = this.territoryTypeData.length > 0 ? this.territoryTypeData.find(i => i.itemValue.trim() == this.entity.territoryTypeCode.trim()).itemData : '';
                this.localvariables.selectedTerritoryTypeUpdateValue = this.entity.territoryTypeCode;
                this.localvariables.selectedTerritoryLanguageUpdateTypeData = this.entity.languageCode != null ? this.territoryLanguageTypeData.length > 0 ? this.territoryLanguageTypeData.find(i => i.itemValue.trim() == this.entity.languageCode.trim()).itemData : '' : '';
                this.localvariables.selectedTerritoryLanguageUpdateTypeValue = this.entity.languageCode;
                this.validBeginingDate = this.ConvertToDateFormat(this.entity.validBeginingDate);
                this.validEndDate = this.ConvertToDateFormat(this.entity.validEndDate);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private deleteTerritoryCode(): void {
        this.isLoading = true;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.territoryCodesComponent.fillTerritoryGroupTypeList();
                if (!(this.localvariables.selectedRootNode.trim() == this.entity.territoryCode.trim()))
                    this.territoryCodesComponent.reloadTerritoryTypes(this.localvariables.selectedRootNode);
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.territoryCodesComponent.nodes = null;
                this.territoryCodesComponent.localvariables.selectedTerritoryGroupData = null;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();

        },
            errData => {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private copyMoveTerritoryCodes() {
        this.isLoading = true;
        this.setCopyMoveTerritoryCodes();
        this.service.PostData(this.entity, this.controllerName, ApiActionName.FinancialtblsCopyMoveTerritoryCodes).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.territoryCodesComponent.fillTerritoryGroupTypeList();
                this.territoryCodesComponent.reloadTerritoryTypes("WW");
                this.territoryCodesComponent.clearTree();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private setCopyMoveTerritoryCodes() {
        this.entity.moveTerritoryCodes = new MoveTerritoryCodes();
        this.entity.moveTerritoryCodes.copyMoveIndicator = this.copyOrMove;
        this.entity.moveTerritoryCodes.sourceTerritoryRootCode = this.localvariables.parentNode;
        this.entity.moveTerritoryCodes.sourceTerritoryCode = this.localvariables.territoryCode;
        this.entity.moveTerritoryCodes.sourceTerritoryTypeCode = this.localvariables.territoryTypeCode;
        this.entity.moveTerritoryCodes.destinationTerritoryRootcode = this.destinationNode.parentNode;
        this.entity.moveTerritoryCodes.destinationTerritoryCode = this.destinationNode.territoryCode
        this.entity.moveTerritoryCodes.destinationTerritoryTypeCode = this.destinationNode.territoryTypeCode
        this.entity.moveTerritoryCodes.superTerritoryCode = this.localvariables.selectedDestinationRootNode;
    }

    private onTerritoryTypeChangeUpdate(value: any) {
        this.localvariables.selectedTerritoryTypeUpdateValue = value;
        this.localvariables.selectedTerritoryTypeUpdateData = this.getItemDataFromContainer(this.territoryTypeData, value);
    }

    private onTerritoryLanguageTypeChangeUpdate(value: any) {
        this.localvariables.selectedTerritoryLanguageUpdateTypeValue = value;
        this.localvariables.selectedTerritoryLanguageUpdateTypeData = this.getItemDataFromContainer(this.territoryLanguageTypeData, value);
    }

    private onTreeNodeClick(node: TreeNode) {
        if (node != null) {
            this.localvariables.currentNode = node.currentNode;
            this.localvariables.parentNode = node.parentNode;
            this.localvariables.levelNumber = node.levelNumber;
            this.localvariables.territoryTypeCode = node.territoryTypeCode;
            this.localvariables.territoryCode = node.territoryCode;
            this.selectedNode = node;
            this.getFinancialTblsTerritoryDetail({ TerritoryCode: node.currentNode });
            this.ChangePanSizeToHalf();
            this.selectedRow = { currentNode: node.currentNode };
        }
    }

    private onBeginingDateChange(value) {
        this.validBeginingDate = value;
        this.entity.validBeginingDate = this.ConvertToStringDateFormat(value);
    }

    private onBeginingDateClear() {
        this.validBeginingDate = null;
        this.entity.validBeginingDate = null;
    }

    private onEndDateChange(value) {
        this.validEndDate = value;
        this.entity.validEndDate = this.ConvertToStringDateFormat(value);
    }

    private onEndDateClear() {
        this.validEndDate = null;
        this.entity.validEndDate = null;
    }

    private onDestinationNodeClick(node: TreeNode) {
        this.destinationNode = node;
    }

    private onTerritoryTypeSelected(value: any) {
        if (value == undefined) {
            this.ChangePanSizeToMax()
            this.entity = new Entity();
        }
        else
            this.localvariables.selectedRootNode = value;
    }

    private onDestinationRootNodeSelected(value: any) {
        this.localvariables.selectedDestinationRootNode = value;
    }

    private onClickCopyTo() {
        if (this.localvariables.currentNode == null || this.localvariables.currentNode == "") {
            this.showMessage(UserMessages.SelectSourceTerritoryError);
            return
        }
        if (this.copyOrMove == "C" || this.copyOrMove == "M") {
            if (this.localvariables.selectedRootNode != null && this.localvariables.selectedRootNode.trim() != "WW") {
                this.showMessage(UserMessages.MoveFromWorldWideError);
                return
            }
        }

        if (this.localvariables.territoryTypeCode == "" || this.localvariables.territoryTypeCode.trim().toLowerCase() == "a") {
            this.showMessage(UserMessages.MoveRootNodeError);
            return
        }
        this.isOpenedSearch = true;
    }

    public onCloseSearch() {
        this.isOpenedSearch = false;
        this.destinationNode = null;
    }

    private territoryCodeCopy() {
        if (!this.destinationNode) {
            this.showMessage(UserMessages.SelectDestinationTerritoryError);
            return;
        }
        if (this.copyOrMove.trim() == CopyMoveCodeChar.Copy || this.copyOrMove.trim() == CopyMoveCodeChar.Move) {
            if (this.localvariables.currentNode == this.destinationNode.currentNode) {
                this.showMessage(UserMessages.TerritorySameSourceAndDestinationError);
                return;
            }

        }

        if (this.copyOrMove.trim() == CopyMoveCodeChar.Copy) {
            if (this.localvariables.selectedRootNode.trim() == this.localvariables.selectedDestinationRootNode.trim()) {
                this.showMessage(UserMessages.TerritorySameRootCopyError);
                return;
            }
        }
        else if (this.copyOrMove.trim() == CopyMoveCodeChar.Move) {
            if (this.localvariables.parentNode != this.destinationNode.parentNode) {
                this.showMessage(UserMessages.TerritoryMoveSameTerritoryError);
                return;
            }
        }
        if (this.copyOrMove.trim() == CopyMoveCodeChar.Copy || this.copyOrMove.trim() == CopyMoveCodeChar.Move) {
            if ((this.localvariables.territoryTypeCode == TerritoryTypeCodeChar.Country || this.localvariables.territoryTypeCode == TerritoryTypeCodeChar.Region) && (this.destinationNode.territoryTypeCode.trim() == TerritoryTypeCodeChar.Country || this.destinationNode.territoryTypeCode.trim() == TerritoryTypeCodeChar.Market)) {
                this.showMessage(UserMessages.TerritorySelectHigherDestinationError);
                return;
            }
        };

        this.copyMoveTerritoryCodes();
        this.isOpenedSearch = false;
    }

    private onClickAdd() {
        this.localvariables.currentNode = this.entity.territoryCode;
        this.entity = new Entity();
        this.resetFields();
        this.mode = UserMessages.PageModeAdd;
        this.entity.Flag = this.ActionFlags.Add;
        this.entity.originalTerritoryCode = this.localvariables.currentNode
        this.ChangePanSizeToMin();
        this.setTogglePanel(true, false, true);
        this.localvariables.selectedTerritoryLanguageUpdateTypeValue = null;
        this.localvariables.selectedTerritoryTypeUpdateValue = null;
        this.disableAllButtons();
    }

    private onClickUpdate() {
        this.territoryCodesComponent.setRowHiglightForTC();
        if (this.entity.territoryCode != undefined && this.entity.territoryCode != null && this.entity.territoryCode != 0) {
            this.selectedRow = 'selected';
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.mode = UserMessages.PageModeEdit;
            this.entity.Flag = this.ActionFlags.Update;
            this.entity.originalTerritoryCode = this.entity.territoryCode;
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.territoryCode) {
            this.disableAllButtons();
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.Flag = this.ActionFlags.Delete;
                    this.entity.originalTerritoryCode = this.localvariables.territoryCode.trim() == this.localvariables.selectedRootNode.trim() ? this.localvariables.currentNode : this.localvariables.parentNode;
                    this.deleteTerritoryCode();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickSave() {
        if (this.validBeginingDate && !this.isValidDateRange("Begin Date", this.validBeginingDate))
            return;
        if (this.validEndDate && !this.isValidDateRange("End Date", this.validEndDate))
            return;
        if (this.validBeginingDate != null && this.validEndDate != null && this.validEndDate < this.validBeginingDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        if (!this.validateDate(this.entity.validEndDate)) {
            if (this.entity.validEndDate == Formats.DatePlaceHolder)
                this.entity.validEndDate = null;
            else {
                this.showMessage("Invalid End Date");
                return;
            }
        }
        this.disableSaveButton = true;
        this.insertUpdateTerritoryCodes();
    }

    private resetFields() {
        this.localvariables.selectedTerritoryLanguageUpdateTypeData = "";
        this.localvariables.selectedTerritoryTypeUpdateData = ""
        this.validBeginingDate = null;
        this.validEndDate = null;
    }

    closeChild() {
        this.close();
        if (this.selectedNode) {
            this.getFinancialTblsTerritoryDetail({ TerritoryCode: this.selectedNode.currentNode });
            this.ChangePanSizeToHalf();
        }
    }

    public postOnReturn() {
        if (this.mode != UserMessages.PageModeEdit) {
            let expandednodeDtls: any = null;
            if (this.territoryCodesComponent.treeState)
                expandednodeDtls = this.territoryCodesComponent.treeState.expandedNodeIds;
            this.territoryCodesComponent.treeState = {
                activeNodeIds: null,
                focusedNodeId: null,
                expandedNodeIds: expandednodeDtls,
                hiddenNodeIds: {}
            }
        }
    }
}

class Entity {
    languageCode: string;
    languageName: string;
    territoryCode: string;
    territoryTypeCode: string;
    rootTerritory: string;
    territoryTypeDescription: number;
    territoryName: string;
    shortName: string;
    validBeginingDate: Date;
    validEndDate: Date;
    formatedValidBeginingDate: Date;
    formatedValidEndDate: Date;
    eraInsertUserId: string;
    eraInsertDate: string;
    eraUpdateUserId: string;
    eraUpdateDate: string;
    originalTerritoryCode: string;
    moveTerritoryCodes: MoveTerritoryCodes;
}

class MoveTerritoryCodes {
    copyMoveIndicator: string;
    sourceTerritoryRootCode: string;
    sourceTerritoryCode: string;
    sourceTerritoryTypeCode: string;
    destinationTerritoryRootcode: string;
    destinationTerritoryCode: string;
    destinationTerritoryTypeCode: string;
    superTerritoryCode: string;
}

class LocalVariables {
    selectedTerritoryLanguageUpdateTypeData: string;
    selectedTerritoryLanguageUpdateTypeValue: string;
    selectedTerritoryTypeUpdateData: string;
    selectedTerritoryTypeUpdateValue: string;
    selectedRootNode: string;
    selectedDestinationRootNode: string;
    territoryName: string;
    territoryCode: string;
    parentNode: string;
    currentNode: string;
    levelNumber: number;
    territoryTypeCode: string;
}





