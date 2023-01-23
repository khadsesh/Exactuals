import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setup-pictureanalysis-schedule',
    templateUrl: './setuppictureanalysisschedule.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisScheduleComponent extends BaseComponent {   
    private autoDataSource: AutoDataSource;
    private scheduleMode: string = '';
    private templateId: number;
    private dialogMode: string = '';

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public zone: NgZone, private autoservice: AutocompleteService, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
        this.selectedMenuValue = '/participation/setup-picture-analysis';
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.fillAutocomplete();
        this.getGridData({ rptCode: this.entity.rptCode });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        let setUpPictureAnalysisMetaData = localStorage.getItem("setupPictureAnalysis") ? JSON.parse(localStorage.getItem("setupPictureAnalysis")) : null;
        this.scheduleMode = setUpPictureAnalysisMetaData.mode;
        switch (setUpPictureAnalysisMetaData.mode) {
            case 'Schedule 1A':
                this.entity.rptCode = 'S1A';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1A";
                break;
            case 'Schedule 1B':
                this.entity.rptCode = 'S1B';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1B";
                break;
            case 'Schedule 1':
                this.entity.rptCode = 'S1';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1";
                break;
            default:
                this.entity.rptCode = null;
                this.selectedMenuValue = "/participation/setup-picture-analysis";
                break;
        }
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 5, ItemValue: 'LISTALL' }, ApiActionName.GetRegionList),
            this.autoservice.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketGroupList),
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, detailMode: "GetTemplateId" }, this.controllerName)
        ]).subscribe(results => {
            this.autoDataSource.regionList = results[0].json();
            this.autoDataSource.regionList = this.autoDataSource.regionList.filter(item => item.itemValue != "WW");
            this.autoDataSource.sourceList = results[1].json();
            this.isLoading = false;
            if (results[2].json().message.status)
                this.templateId = results[2].json().entity.terrTemplateId;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.isLoading = true;
        forkJoin([
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'D' }, this.controllerName),
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'T' }, this.controllerName),
            this.service.SearchData({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'M' }, this.controllerName)
        ]).subscribe(results => {
            if (results[0].json().message.status) {
                this.entity.description = results[0].json().entity.description;
                this.entity.breakoutIndicator = results[0].json().entity.breakoutIndicator;
                this.entity.indentLevel = results[0].json().entity.indentLevel;
                this.entity.createdby = results[0].json().entity.createdby;
                this.entity.createdDate = results[0].json().entity.createdDate;
                this.entity.revisedBy = results[0].json().entity.revisedBy;
                this.entity.revisedDate = results[0].json().entity.revisedDate;
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                this.entity.regionCode = results[1].json().entity ? results[1].json().entity.regionCode : null;
                this.entity.regionName = results[1].json().entity ? results[1].json().entity.regionName : null;
            }
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            if (results[2].json().message.status) {
                this.entity.selectedSourceCode = [];
                let selectedData = results[2].json().entityList;
                if (selectedData.length > 0) {
                    selectedData.forEach(d => {
                        this.entity.selectedSourceCode.push({ itemData: d.sourceDesc, itemValue: d.sourceCode });
                        this.entity.sourceCode = this.entity.sourceCode + d.itemValue + "~";
                    });
                    this.entity.sourceCode = this.entity.sourceCode.replace(/~\s*$/, '');
                }
            }
            else
                this.showMessage(results[2].json().message.lastUserMessage, UserMessages.showMessageTitle, results[2].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ rptCode: this.entity.rptCode });
    }

    public postonDeleteGridRow() {
        this.getGridData({ rptCode: this.entity.rptCode });
    }
   
    private onRegionTypeChange(value) {
        this.entity.regionCode = value ? value : null;
        this.entity.regionName = this.getItemDataFromContainer(this.autoDataSource.regionList, value);
    }

    private onSourceChange(value) {
        this.entity.sourceCode = '';
        for (let sourceCode of value)
            this.entity.sourceCode = this.entity.sourceCode + sourceCode.itemValue + "~";
        this.entity.sourceCode = this.entity.sourceCode.replace(/~\s*$/, '');
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.setEntity();
        this.onClickAddRecord();
    }

    private onClickSave() {
        if (this.templateId == undefined || this.templateId == 0) {
            this.showMessage("Corresponding template not found'");
            return;
        }
        this.entity.sourceCode = this.entity.sourceCode ? this.entity.sourceCode : null;
        this.entity.terrTemplateId = this.templateId;
        this.onClickSaveRecord(this.entity);
    }

    private onClickReturn() {
        this.onReturn();
    }

    private onClickCancel() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickButtonAction(mode) {
        switch (mode) {
            case "Headings":
                this.globalSettings.currentScreen.routelink = "/participation/setup-picture-analysis-headings";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "Label Codes":
                if (!this.selectedRow) {
                    this.showMessage('Please select a row');
                    return;
                }
                else 
                    this.dialogMode = mode;
                break;
            case "Channels":
                if (!this.selectedRow) {
                    this.showMessage('Please select a row');
                    return;
                } else 
                    this.dialogMode = mode;
                break;
            case "Preview":
                this.dialogMode = mode;
                break;
            default: break;
        }
    }

    private onCloseDlg() {
        this.dialogMode = "";
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.close();
            this.onCloseDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    GridModel = [{ field: 'description', title: 'Description', width: 100, filterable: true, template: "pictureAnalysisDesc" }]
}

class Entity {
    description: string;
    rowNumber: number;
    rptCode: string;
    terrTemplateId: number;
    indentLevel: number = 1;
    breakoutIndicator: boolean;
    regionCode: string;
    regionName: string;
    selectedSourceCode: any = [];
    sourceCode: string
    sourceDesc: string;
    showIndicator: string;
    mode: string;
}

class AutoDataSource {
    sourceList: Array<ItemData>;
    regionList: Array<ItemData>;
}