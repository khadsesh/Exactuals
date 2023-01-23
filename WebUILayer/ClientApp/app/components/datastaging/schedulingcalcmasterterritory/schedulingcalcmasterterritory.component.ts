import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, ApplicationId, DefaultSelections } from '../../common/constants';
import { SelectableSettings, CheckableSettings } from '@progress/kendo-angular-treeview';
@Component({
    selector: 'schedulingcalcMasterterritory',
    templateUrl: './schedulingcalcMasterterritory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterTerritoryComponent extends BaseComponent {
    private sourceCodeData: Array<ItemData>;
    private territoryTemplateData: Array<ItemData>;

    public checkableSetting: CheckableSettings = {
        checkChildren: true,
        enabled: true,
        checkParents: true,
        mode: 'multiple'
    }
    public treeConfig = {
        DisplayField: 'territoryName', IdField: 'territoryId', ParentIdField: 'territoryParentId', expandByIdField: 'territoryId', checkByIdField: 'shortName', selectByIdField: 'territoryId',
        ExpandedMode: "{ mode: 'multiple' }",       
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.getCalcMasterSourceTypeList();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.treeViewHeight = this.setTreeViewHeight(this.topResultCtrlElementView.nativeElement.offsetHeight + 70);
    }

    private getCalcMasterSourceTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.sourceCodeData = result.json();
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeData ? this.sourceCodeData.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode;
            }
            else
                this.entity.source = this.getItemDataFromContainer(this.sourceCodeData, DefaultSelections.DataStagingSelectedSource);
            this.getTemplateTerritoryTypeList();
        }, errData => { this.isLoading = false; });
    }

    private getTemplateTerritoryTypeList() {
        this.autoservice.GetListItemData({ itemData: "Y", itemValue: ApplicationId.Participation }, ApiActionName.GetTemplateTerritoryList).subscribe(result => {
            this.territoryTemplateData = result.json();
            if (this.territoryTemplateData.length > 0) {
                this.entity.territoryTemplateId = this.territoryTemplateData[0].itemValue;
                this.entity.territoryTemplateData = this.territoryTemplateData[0].itemData;
                this.getTerritoryCodes();
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeDataChange(value) {
        if (value) {
            this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = value;
            this.getTerritoryCodes();
        }
        else
            this.entity.source = null;
    }

    private getTerritoryCodes() {
        if (this.entity.source && this.entity.territoryTemplateId) {
            this.isLoading = true;
            this.service.SearchData(
                {
                    source: this.entity.source,
                    territoryTemplateId: this.entity.territoryTemplateId
                }
                , this.controllerName).subscribe(result => {
                    if (result.json().message.status) {
                        this.entity.checkedNodes = [];
                        this.entity.expandedKeys = [];
                        result.json().entityList[0].savedTerritoryList.forEach((d) => {
                            if (!this.entity.checkedNodes.find(i => i == d.shortName))
                                this.entity.checkedNodes.push(d.shortName);
                        });                        
                        result.json().entityList[0].territoryList.forEach((d) => {
                            if (!this.entity.expandedKeys.find(i => i == d.territoryId))
                                this.entity.expandedKeys.push(d.territoryId);
                        });
                        this.entity.treeNodes = result.json().entityList[0].territoryList;
                    }
                    else
                        this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                    this.isLoading = false;
                },
                errData => { this.isLoading = false; });
        }
        else
            this.isLoading = false;
    }

    private onTerritoryTemplateDataChange(value) {
        this.entity.territoryTemplateId = value;
        this.getTerritoryCodes();
    }

    private onClickSelectAll(status) {
        this.entity.selectAll = status;
        this.entity.checkedNodes = [];
        this.entity.selectedKeys = [];
        if (this.entity.selectAll) {
            this.entity.treeNodes.forEach((d) => {
                if (!this.entity.checkedNodes.find(i => i == d.shortName))
                    this.entity.checkedNodes.push(d.shortName);
            });
        }
    }

    private onClickExpandTree(status) {
        this.entity.expandAllNodes = status;
        this.entity.expandedKeys = [];
        if (this.entity.expandAllNodes) {
            this.entity.treeNodes.forEach((d) => {
                if (!this.entity.expandedKeys.find(i => i == d.territoryId))
                    this.entity.expandedKeys.push(d.territoryId);
            });
        }
    }

    private onSaveClick() {
        if (this.entity.source && this.entity.territoryTemplateId) {
            this.disableSaveButton = true;
            this.isLoading = true;
            this.insertUpdateData();
        }
    }

    private insertUpdateData() {
        this.service.InsertUpdateData({
            Flag: this.ActionFlags.Update,
            TerritoryTemplateId: this.entity.territoryTemplateId,
            Deliminator: this.entity.deliminator,
            Source: this.entity.source,
            SelectAll: this.entity.selectAll,
            SelectedTerritoryIds: this.entity.deliminator + this.entity.checkedNodes.join(this.entity.deliminator)
        }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.disableSaveButton = false
        },
            errData => { this.disableSaveButton = false; this.isLoading = false; });
    }

    public handelOncheckedKeysChange(e) {
        this.entity.checkedNodes = e;
    }
}

class Entity {
    territoryTemplateId: number;
    territoryTemplateData: string = '';
    deliminator: string = '|';
    source: string;
    selectAll: boolean = false;
    expandAllNodes: boolean = true;
    checkedNodes: any[] = [];
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}