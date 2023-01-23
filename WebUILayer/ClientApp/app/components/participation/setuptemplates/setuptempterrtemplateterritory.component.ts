import { Component, ViewContainerRef, NgZone, Router, ViewChild, ElementRef, Renderer2 } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseTreeComponent } from "../../common/basetree.component";;
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApplicationId, Formats, UserMessages, ToasterType, TerritaryTypeConstants, ApiActionName } from '../../common/constants';
import { TemplateTerritoryComponent } from '../common/templateterritory/templateterritory.component';
import { ItemData } from "../../common/base.component";

@Component({
    selector: 'setup-templates-terr-template-territory',
    templateUrl: './setuptempterrtemplateterritory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesTerrTemplateTerritoryComponent extends BaseTreeComponent {
    private dialogMode: string = '';
    private tempDialogTreeNode: any;
    private selectedTreeNode: any;
    private autoDataSource: AutoDataSource;
    private treeViewHeightCal;
    private gridViewHeightDlgCal;
    private treeViewHeightDlgCal;
    @ViewChild(TemplateTerritoryComponent) templateTerritoryComponent;
    @ViewChild('topResultCtrl') topResultCtrlElement: ElementRef;
    @ViewChild('topResultCtrlDlgElementView') topResultCtrlDlgElementView: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = '/participation/setup-templates-terr-template';
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.topResultCtrlElement != undefined)
            this.treeViewHeightCal = this.setTreeViewHeight(145 + this.topResultCtrlElement.nativeElement.offsetHeight);
        this.onWindowResize(event);
    }

    ngAfterViewInit() {
        this.onWindowResize(event);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearchForTree(117, this.renderer);
        this.resizeFlyOffSearchForGrid(30, this.renderer);
    }

    private resizeFlyOffSearchForTree(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            this.treeViewHeightDlgCal = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
        }
    }

    private resizeFlyOffSearchForGrid(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            this.gridViewHeightDlgCal = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
        }
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("setupTempTerrTempMetaData") ? JSON.parse(localStorage.getItem("setupTempTerrTempMetaData")) : null;
        if (!this.searchModel) {
            this.showMessage("Please select a Territory Template");           
            this.onMenuTypeChange("/participation/setup-templates-terrtemplate");
            return;
        }
        this.entity.terrTemplateId = this.searchModel.territoryTemplateId;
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

    private onMenuTypeChange(value) {
        if (value) {
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    public onTreeNodeClick(e) {
        this.selectedTreeNode = e.dataItem;
        this.selectedNode = e.dataItem;
        this.selectedTreeNode.territoryTypeCode == "Z" ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true);
    }

    private onClickButtonAction(mode) {
        if (mode == "Back") {
            this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else if (mode == "Move To") {
            if (!this.selectedTreeNode) {
                this.showMessage('Please Select a source Territory');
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
            this.service.PostData([{ "Flag": this.ActionFlags.Update, moveCopyIndicator: "M", "terrTemplateId": this.searchModel.territoryTemplateId, "RootTerritoryCode": this.selectedTreeNode.nodeParentId, "TerritoryCode": this.selectedTreeNode.nodeId, "TerritoryTypeCode": this.selectedTreeNode.territoryTypeCode },
            { "Flag": this.ActionFlags.Update, moveCopyIndicator: "M", "terrTemplateId": this.searchModel.territoryTemplateId, "RootTerritoryCode": this.tempDialogTreeNode.nodeParentId, "TerritoryCode": this.tempDialogTreeNode.nodeId, "TerritoryTypeCode": this.tempDialogTreeNode.territoryTypeCode }
            ], this.controllerName, "MoveTo").subscribe(result => {
                let message = result.json();
                if (message.status) {
                    this.dialogMode = '';
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                    if (this.templateTerritoryComponent)
                        this.templateTerritoryComponent.refreshTreeNode();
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
                "Flag": this.ActionFlags.Update, "terrTemplateId": this.searchModel.territoryTemplateId,
                "territoryCode": this.selectedRow.nodeId,
                "rootTerritoryCode": this.tempDialogTreeNode.nodeParentId,
                "levelNo": this.tempDialogTreeNode.nodeLevelNumber,
            }, this.controllerName, "IdentifyNew").subscribe(result => {
                let message = result.json();
                if (message.status) {
                    this.dialogMode = '';
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                    if (this.templateTerritoryComponent)
                        this.templateTerritoryComponent.refreshTreeNode();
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

    public onIdentifyNewGridRowSelect(e) {
        this.selectedRow = e != null ? e.dataItem : null;
    }

    public onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.onClickAddNode();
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

    private getNodeDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ terrTemplateId: this.searchModel.territoryTemplateId, TerritoryCode: this.selectedTreeNode ? this.selectedTreeNode.nodeId : null }, this.controllerName).subscribe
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


    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.terrTemplateId = this.searchModel.territoryTemplateId;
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

    private onClickDeleteOk() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you Want to delete the selected Territory?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.entity.terrTemplateId = this.searchModel.territoryTemplateId;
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

    private onlanguageCodeChange(value) {
        this.entity.languageCode = value ? value : null;
        this.entity.languageCodeData = this.getItemDataFromContainer(this.autoDataSource.languageCode, this.entity.languageCode);
    }

    private checkFormValid(): boolean {
        return (!this.entity.territoryCode || !this.entity.shortName || !this.entity.longName || this.disableSaveButton);
    }

    private refreshTree() {
        if (this.templateTerritoryComponent)
            this.templateTerritoryComponent.getTerritoryGroupTypeList();
        this.selectedTreeNode = null;
        this.entity = new Entity();
        this.entity.terrTemplateId = this.searchModel.territoryTemplateId;
        this.close();
    }
}

class Entity {
    terrTemplateId: number;
    territoryCode: string;
    languageCode: string;
    languageCodeData: string;
    shortName: string;
    longName: string;
    rootTerritoryCode: string;
    territoryTypeCode: string = "Z";
}

class AutoDataSource {
    languageCode: Array<ItemData>;
}