import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, ViewChild, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AuthenticationService, ParisDBService } from "../../../../providers/providers.component";
import { DialogService, GridDataResult, State, process, DataStateChangeEvent } from "../../kendo.component";
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';

@Component({
    selector: 'setup-pictureanalysis-prof-analysis',
    templateUrl: './setuppictureanalysisprofanalysis.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisProfAnalysisComponent extends BaseComponent {
    private isOpenAssignRemove: boolean = false;
    public gridAssignData: Array<Entity>;
    public gridAssignDataResult: GridDataResult;
    public gridUnAssignData: Array<Entity>;
    public gridUnAssignDataResult: GridDataResult;
    private gridAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignConfig = this.cloneGridConfig();
    private gridAssignConfig = this.cloneGridConfig();
    public gridAssignArray: Array<Entity>;
    public gridUnAssignArray: Array<Entity>;
    @ViewChild("topResultCtrlDlg") topResultCtrlDlgElem;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public zone: NgZone, public service: ParisDBService, public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.selectedMenuValue = '/participation/setup-picture-analysis-prof-analysis';
        this.entity = new Entity();
        this.gridUnAssignConfig.selectable.mode = 'multiple';
        this.gridUnAssignConfig.selectable.checkboxOnly = true;
        this.gridAssignConfig.selectable.mode = 'multiple';
        this.gridAssignConfig.selectable.checkboxOnly = true;
        this.gridAssignData = new Array<Entity>();
        this.gridUnAssignData = new Array<Entity>();
        this.gridAssignArray = new Array<Entity>();
        this.gridUnAssignArray = new Array<Entity>();
        this.gridSearch();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setWindowAccessId(this.globalSettings);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(60, this.renderer);
    }

    public resizeFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultCtrlDlgElem != undefined) {
                const prntH = render.parentNode(this.topResultCtrlDlgElem.nativeElement);
                this.gridUnAssignConfig.height = prntH.offsetHeight - (this.topResultCtrlDlgElem.nativeElement.offsetHeight + extraPadd);
                this.gridAssignConfig.height = prntH.offsetHeight - (this.topResultCtrlDlgElem.nativeElement.offsetHeight + extraPadd);
            }
        }, 100);
    }

    private gridSearch() {
        this.getGridData({});
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ expId: this.entity.expId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.rowDescription = result.json().entity.rowDescription;
                this.entity.createdby = result.json().entity.createdby;
                this.entity.createdDate = result.json().entity.createdDate;
                this.entity.revisedBy = result.json().entity.revisedBy;
                this.entity.revisedDate = result.json().entity.revisedDate;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickResequence() {
        if (this.gridData.total > 1) {
            this.isLoading = true;
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++) {
                let sequenceNumber = datasourcedata.findIndex(d => d.sequenceNumber == i + 1);
                if (i == datasourcedata.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + (sequenceNumber + 1);
                else
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + (sequenceNumber + 1) + '|';
            }
            this.service.PostData(this.entity, this.controllerName, "Resequence").subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.gridSearch();
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    private onClickAssignItem() {
        if (!this.selectedRow) {
            this.showMessage("Please select a row");
            return false;
        }
        else {
            this.onClickReset();
            this.gridAssignData = new Array<Entity>();
            this.gridUnAssignData = new Array<Entity>();
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.entity.assignRemoveEntity = [];
            this.isOpenAssignRemove = true;
            this.GetAssignData();
            //setTimeout(() => {
            this.resizeFlyOffSearch(60, this.renderer);
            //}, 100);
        }
    }

    private GetAssignData() {
        this.isLoading = true;
        this.entity.assignUnassignInd = "Assign";
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.gridAssignData = result.json().entityList;
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.isLoading = false;
            this.entity.assignUnassignInd = null;
        }, errData => { this.isLoading = false; });
    }

    private GetUnAssignData() {
        this.isLoading = true;
        this.entity.assignUnassignInd = "Unassign";
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.gridUnAssignData = result.json().entityList;
                this.entity.assignRemoveEntity = new Array<AssignRemove>();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.isLoading = false;
            this.entity.assignUnassignInd = null;
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        if (!this.entity.itemCodeLike && !this.entity.itemDescLike)
            this.showMessage("Please enter at least one value").subscribe(result => {
                this.setFocusAfterValidation("ItemCode", "HTML");
            });
        else
            this.GetUnAssignData();
    }

    private onClickReset() {
        this.entity.itemCodeLike = this.entity.itemDescLike = null;
    }

    private onMultiselectAssign(itemCollectionAssign) {
        this.gridUnAssignArray = itemCollectionAssign;
    }

    private onMultiselectUnAssign(itemCollectionUnAssign) {
        this.gridAssignArray = itemCollectionUnAssign;
    }

    private onClickAssign() {
        if (this.gridAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignItemCode == this.gridAssignArray[i].itemCode));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.AssignItemCode = this.gridAssignArray[i].itemCode;
                    assignRemove.Mode = true;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridAssignData.push(this.gridAssignArray[i]);
                var indexOfItem = this.gridUnAssignData.findIndex(item => item.itemCode == this.gridAssignArray[i].itemCode);
                this.gridUnAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridAssignArray = new Array<Entity>();
        }
    }

    private onClickRemove() {
        if (this.entity.assignRemoveEntity == null)
            this.entity.assignRemoveEntity = new Array<AssignRemove>();
        if (this.gridUnAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridUnAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignItemCode == this.gridUnAssignArray[i].itemCode));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.UnassignItemCode = this.gridUnAssignArray[i].itemCode;
                    assignRemove.Mode = false;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridUnAssignData.push(this.gridUnAssignArray[i]);
                var indexOfItem = this.gridAssignData.findIndex(item => item.itemCode == this.gridUnAssignArray[i].itemCode);
                this.gridAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignArray = new Array<Entity>();
        }
    }

    private onOKAssignUnassign() {
        this.isLoading = true;
        this.service.PostData(this.entity, this.controllerName, ApiActionName.UpdateAssignUnassignList).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridAssignData = new Array<Entity>();
                this.gridUnAssignData = new Array<Entity>();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.closeDlg();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private dataStateChangeAssign(state: DataStateChangeEvent): void {
        this.gridAssignState = state;
        this.gridAssignDataResult = process(this.gridAssignData, this.gridAssignState);
    }

    private resetFilterAssign(): void {
        this.gridAssignState.filter = undefined;
        this.gridAssignDataResult = { data: this.gridAssignData, total: this.gridAssignData.length };
    }

    private dataStateChangeUnAssign(state: DataStateChangeEvent): void {
        this.gridUnAssignState = state;
        this.gridUnAssignDataResult = process(this.gridUnAssignData, this.gridUnAssignState);
    }

    private resetFilterUnAssign(): void {
        this.gridUnAssignState.filter = undefined;
        this.gridUnAssignDataResult = { data: this.gridUnAssignData, total: this.gridUnAssignData.length };
    }

    private onSelectAllUnassign(selectAllState) { }
    private onSelectAllAssign(selectAllState) { }

    private closeDlg() {
        this.isOpenAssignRemove = false;
    }

    AssignUnAssignColumns = [{ field: 'itemCode', title: 'Item Code', width: 140, filterable: true },
    { field: 'itemDesc', title: 'Description', width: 180, filterable: true }];

    GridModel = [{ field: 'rowDescription', title: "Row Description", width: 100, filterable: true },
    { field: 'expId', title: 'expId', width: 100, filterable: true, hidden: true },
    { field: 'sequenceNumber', title: 'sequenceNumber', width: 100, filterable: true, hidden: true }];
}

class Entity {
    callerId: number;
    rowDescription: string;
    expId: number;
    sequenceNumber: number;
    stringSequence: string;
    itemCode: string;
    assignUnassignInd: string;
    itemCodeLike: string;
    itemDescLike: string;
    assignRemoveEntity: AssignRemove[] = new Array<AssignRemove>();
}

class AssignRemove {
    AssignItemCode: string;
    UnassignItemCode: string;
    Mode: boolean;
}