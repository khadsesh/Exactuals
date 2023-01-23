import { Component, ViewContainerRef, ViewChild, NgZone, ElementRef, Renderer2 } from '../../angular.component';
import { Router } from '@angular/router';
import { ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, TerritaryTypeConstants } from '../../common/constants';
import { TerritoryHierarchyComponent } from '../common/territoryhierarchy/territoryhierarchy.component';
import { BaseTreeComponent } from "../../common/basetree.component";

@Component({
    selector: 'setup-contract-territoryhierarchy',
    templateUrl: './setupcontractterritoryhierarchy.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractTerritoryHierarchyComponent extends BaseTreeComponent {
    private dialogMode: string = '';
    private isOpenedSearch: boolean = false;
    private tempDialogTreeNode: any;
    private selectedTreeNode: any;
    private selectedContractGroup: any;
    private selectedToRegion: any;
    private autoDataSource: AutoDataSource;
    private treeViewHeightCal;
    private treeViewHeightDlgCal;
    private gridViewHeightDlgCal;
    @ViewChild(TerritoryHierarchyComponent) territoryHierarchyComponent;
    @ViewChild('topResultCtrlDlg') topResultCtrlDlgElementView: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.selectedMenuValue = '/participation/setup-contract-terrhierarchy';
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.searchModel = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        if (!this.searchModel) {
            this.isOpenedSearch = true;
            return;
        }
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeightCal = this.setTreeViewHeight(215);
        this.onWindowResize(event);
    }

    ngAfterViewInit() {
        this.onWindowResize(event);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearchForTree(140, this.renderer);
        this.resizeFlyOffSearchForGrid(35, this.renderer);
    }

    public resizeFlyOffSearchForTree(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            this.treeViewHeightDlgCal = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
        }
    }

    public resizeFlyOffSearchForGrid(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            this.gridViewHeightDlgCal = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
        }
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Lang, sortOrder: 0 }, ApiActionName.GetTerritoryTypeLangList)
            .subscribe(results => {
                this.autoDataSource.languageCode = results.json();
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public onTreeNodeClick(e) {
        this.selectedTreeNode = e.dataItem;
        this.selectedNode = e.dataItem;
        this.treeNodeButtonAccess();
    }

    public postSetButtonPanelAccess() {
        if (this.selectedTreeNode)
            this.treeNodeButtonAccess();
    }

    private treeNodeButtonAccess() {
        if (this.selectedTreeNode.territoryTypeCode == "Z") {
            this.buttonPanelAccess.AllowAdd = this.actualButtonPanelMatrix.AllowAdd;
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
            this.buttonPanelAccess.AllowDelete = this.actualButtonPanelMatrix.AllowDelete;
        }
        else {
            this.buttonPanelAccess.AllowEdit = true;
            this.buttonPanelAccess.AllowDelete = false;
            this.buttonPanelAccess.AllowAdd = (this.selectedTreeNode.territoryTypeCode == "C" || this.selectedTreeNode.territoryTypeCode == "M") ? false : true;
        }
    }

    private onTerritoryGroupChange(value) {
        this.selectedNode = this.selectedTreeNode = null;
        this.actualButtonPanelMatrix.AllowAdd ? this.buttonPanelAccess.AllowAdd = true : null;
        this.buttonPanelAccess.AllowEdit = false;
        this.buttonPanelAccess.AllowDelete = false;
    }

    private onClickButtonAction(mode) {
        if (mode == "Move To") {
            if (!this.selectedTreeNode) {
                this.showMessage('Please Select a source Territory');
                return;
            }
            if (this.selectedTreeNode.territoryTypeCode == "WW" || this.selectedTreeNode.territoryTypeCode == "ww" || this.selectedTreeNode.territoryTypeCode == "Z" || this.selectedTreeNode.territoryTypeCode == "z" || this.selectedTreeNode.territoryTypeCode.length == 0 || this.selectedTreeNode.territoryTypeCode == "") {
                this.showMessage('Cannot Move the root');
                return;
            }
        }
        this.dialogMode = mode;
    }

    private dialogOk() {
        if (this.dialogMode == "Move To") {
            if (!this.tempDialogTreeNode) {
                this.showMessage("Please Select a destination Territory");
                return;
            }
            if (this.tempDialogTreeNode.territoryCode == this.selectedTreeNode.territoryCode) {
                this.showMessage('Source and the Destination Territory codes cannot be same');
                return;
            }
            if ((this.tempDialogTreeNode.territoryTypeCode == "C" || this.tempDialogTreeNode.territoryTypeCode == "R") && (this.tempDialogTreeNode.territoryTypeCode == "C" || this.tempDialogTreeNode.territoryTypeCode == "M")) {
                this.showMessage('Please select a higher destination Territory Type');
                return false;
            }
            this.isLoading = true;
            this.service.PostData([{ "Flag": this.ActionFlags.Update, moveCopyIndicator: "M", "contractId": this.searchModel.contractId, "RootTerritoryCode": this.selectedTreeNode.nodeParentId, "TerritoryCode": this.selectedTreeNode.nodeId, "TerritoryTypeCode": this.selectedTreeNode.territoryTypeCode },
            { "Flag": this.ActionFlags.Update, moveCopyIndicator: "M", "contractId": this.searchModel.contractId, "RootTerritoryCode": this.tempDialogTreeNode.nodeParentId, "TerritoryCode": this.tempDialogTreeNode.nodeId, "TerritoryTypeCode": this.tempDialogTreeNode.territoryTypeCode }
            ], this.controllerName, "MoveTo").subscribe(result => {
                let message = result.json();
                if (message.status) {
                    this.tempDialogTreeNode = null;
                    this.dialogMode = '';
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                    if (this.territoryHierarchyComponent)
                        this.territoryHierarchyComponent.refreshTreeNode();
                }
                else
                    this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
                this.isLoading = false;
            }, errData => {
                this.isLoading = false;
            });
        }
        else if (this.dialogMode == "Identify New") {
            if (!this.tempDialogTreeNode || !this.tempDialogTreeNode.territoryCode || !this.selectedRow) {
                this.showMessage('Please select a territory code in the grid and parent territory code in treeview');
                return;
            }
            this.isLoading = true;
            this.service.PostData({
                "Flag": this.ActionFlags.Update, "contractId": this.searchModel.contractId,
                "territoryCode": this.selectedRow.nodeId,
                "rootTerritoryCode": this.tempDialogTreeNode.nodeParentId,
                "levelNo": this.tempDialogTreeNode.nodeLevelNumber,
            }, this.controllerName, "IdentifyNew").subscribe(result => {
                let message = result.json();
                if (message.status) {
                    this.dialogMode = '';
                    this.tempDialogTreeNode = null;
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                    if (this.territoryHierarchyComponent)
                        this.territoryHierarchyComponent.refreshTreeNode();
                }
                else
                    this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
                this.isLoading = false;
            }, errData => {
                this.isLoading = false;
            });
        }
        else if (this.dialogMode == "Mass Move") {
            if (!this.tempDialogTreeNode) {
                this.showMessage('Please check at least one territory to move');
                return;
            }
            if (!this.selectedToRegion) {
                this.showMessage('Please select To Region');
                return;
            }
            this.isLoading = true;
            this.service.PostData({
                "Flag": this.ActionFlags.Update,
                "contractId": this.searchModel.contractId,
                "rootTerritoryCode": this.selectedToRegion,
                "territoryCode": this.tempDialogTreeNode.join("|") + "|"
            },
                this.controllerName, "MassMove").subscribe(result => {
                    let message = result.json();
                    if (message.status) {
                        this.dialogMode = '';
                        this.tempDialogTreeNode = null;
                        this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                        if (this.territoryHierarchyComponent)
                            this.territoryHierarchyComponent.refreshTreeNode();
                    }
                    else
                        this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
                    this.isLoading = false;
                }, errData => {
                    this.isLoading = false;
                });
        }
    }

    private closeDialog() {
        this.dialogMode = '';
        this.tempDialogTreeNode = null;
    }

    public onDialogTreeNodeClick(e) {
        if (e.dataItem)
            this.tempDialogTreeNode = e.dataItem;
        else
            this.tempDialogTreeNode = null;
    }

    public onContractGroupSelect() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onIdentifyNewGridRowSelect(e) {
        this.selectedRow = e != null ? e.dataItem : null;
    }

    private onToRegionSelect(e) {
        this.selectedToRegion = e;
    }

    private onMassMoveTreeNodeChecked(e) {
        this.tempDialogTreeNode = e;
    }

    private getNodeDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ ContractId: this.searchModel.contractId, TerritoryCode: this.selectedTreeNode ? this.selectedTreeNode.nodeId : null }, this.controllerName).subscribe
            (result => {
                if (result.json().message.status) {
                    this.entity = result.json().entity;
                    this.entity.languageCodeData = this.getItemDataFromContainer(this.autoDataSource.languageCode, this.entity.languageCode);
                    this.getInputfocusElem();
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            })
    }

    public onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.onClickAddNode();
    }

    public postClickAddNode() {
        this.autoDataSource.parentRegion = null;
        let parentdata: any = [];
        parentdata.push({ itemData: "Root", itemValue: "Root" });
        if (this.selectedNode) {
            parentdata.push({ itemData: this.selectedNode.nodeDescription, itemValue: this.selectedNode.nodeId });
            this.entity.parentTerrCode = this.selectedNode.nodeId;
            this.entity.parentTerrCodeData = this.selectedNode.nodeDescription;
        }
        this.autoDataSource.parentRegion = parentdata;
        this.entity.parentLevelNumber = this.selectedTreeNode ? this.selectedTreeNode.nodeLevelNumber + 1 : 1;
        this.entity.Flag = this.ActionFlags.Add;
    }

    public onClickUpdate() {
        this.mode = UserMessages.PageModeEdit;
        this.entity = new Entity();
        this.onClickUpdateNode();
    }

    public postClickUpdateNode() {
        this.getNodeDetail();
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        this.entity = new Entity();
        this.getNodeDetail();
        this.onClickDeleteNode();
    }

    private onClickSave() {
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        if (this.entity.parentTerrCode == "Root")
            this.entity.parentTerrCode = null;
        this.entity.contractId = this.searchModel.contractId;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.refreshTree();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private refreshTree() {
        if (this.territoryHierarchyComponent)
            if (this.entity.parentTerrCode)
                this.territoryHierarchyComponent.refreshTreeNode();
            else
                this.territoryHierarchyComponent.getTerritoryGroupTypeList();
        this.selectedTreeNode = null;
        this.selectedToRegion = null;
        this.entity = new Entity();
        this.close();
        this.selectedNode = null;
    }

    private onClickDeleteOk() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you Want to delete the selected Territory?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.entity.contractId = this.searchModel.contractId;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status) {
                            this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                            this.refreshTree();
                        }
                        else
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        }
    }

    private onParentRegionChange(value) {
        this.entity.parentTerrCode = value ? value : null;
        this.entity.parentTerrCodeData = this.getItemDataFromContainer(this.autoDataSource.parentRegion, value);
    }

    private onlanguageCodeChange(value) {
        this.entity.languageCode = value ? value : null;
        this.entity.languageCodeData = this.getItemDataFromContainer(this.autoDataSource.languageCode, this.entity.languageCode);
    }

    private checkFormValid(): boolean {
        return ((this.mode == 'Add' && !this.entity.parentTerrCode) || !this.entity.territoryCode || !this.entity.shortName || !this.entity.longName || this.disableSaveButton);
    }
}

class Entity {
    contractId: number;
    territoryCode: string;
    languageCode: string;
    languageCodeData: string;
    shortName: string;
    longName: string;
    parentTerrCode: string = "Root";
    parentTerrCodeData: string = "Root";
    parentLevelNumber: number;
    rootTerritoryCode: string;
}

class AutoDataSource {
    parentRegion: Array<ItemData>;
    languageCode: Array<ItemData>;
}