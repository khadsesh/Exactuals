import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../../angular.component';
import { DialogService } from '../../../kendo.component';
import { BaseComponent, ItemData, } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from '../../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'includeexcluderes',
    templateUrl: './includeexcluderes.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class SetupProductDetailItemHierIncExcComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('excludeId') excludeId;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('productId') productId;

    public autoDataSource: AutoDataSource;
    private tempFlyOffData: any;
    public calledFromFlyOff: string;
    public isOpenSearch: boolean = false;;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupProductDetailItemHierarchy";
        this.calledFromFlyOff = "Residuals";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        this.entity.nodeType = this.calledFrom;
        this.entity.nodeId1 = this.excludeId;
        this.entity.productId = this.productId;
        this.searchModel = [];
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode)
            this.searchModel.itemCode = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.mode == UserMessages.PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetMarketListRes),
        this.autoservice.GetListItemData({}, ApiActionName.GetFinancialSourcesList),
        this.autoservice.GetListItemData({}, ApiActionName.GetDistributionChannelList),
        this.autoservice.GetListItemData({}, ApiActionName.GetLabelList)]).subscribe(results => {
            this.autoDataSource.marketGroupList = results[0].json();
            this.autoDataSource.financialSourcesList = results[1].json();
            this.autoDataSource.distChannelList = results[2].json();
            this.autoDataSource.labelList = results[3].json();
            if (this.mode != UserMessages.PageModeAdd) {
                this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
                    if (result.json().message.status)
                        this.setLocalvariables(result.json().entity)
                });
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.setupProductDetailItemHierIncExcEntity = resultEntity.setupProductDetailItemHierIncExcEntity;
        this.entity.setupProductDetailItemHierIncExcEntity.excludeId = this.excludeId;
        this.entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc = resultEntity.setupProductDetailItemHierIncExcEntity.dataOriginDesc;
        this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = resultEntity.setupProductDetailItemHierIncExcEntity.territoryName;
        this.entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, resultEntity.setupProductDetailItemHierIncExcEntity.marketGroupCode);
        this.entity.setupProductDetailItemHierIncExcEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, resultEntity.setupProductDetailItemHierIncExcEntity.distChannelCode);
        this.entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesList, resultEntity.setupProductDetailItemHierIncExcEntity.financialSourceCode);
        this.entity.setupProductDetailItemHierIncExcEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, resultEntity.setupProductDetailItemHierIncExcEntity.labelCode);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    public onChangeAutoComplete(value, mode) {
        switch (mode) {
            case 'marketGroup':
                this.entity.setupProductDetailItemHierIncExcEntity.marketGroupCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, value);
                break;
            case 'distChannel':
                this.entity.setupProductDetailItemHierIncExcEntity.distChannelCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, value);
                break;
            case 'financialSources':
                this.entity.setupProductDetailItemHierIncExcEntity.financialSourceCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesList, value);
                break;
            case 'label':
                this.entity.setupProductDetailItemHierIncExcEntity.labelCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, value);
                break;
            default:
                break;
        }
    }

    public openFlyoffSearch() {
        this.isOpenSearch = true;
    }

    public closeSearch() {
        setTimeout(() => { this.setFocusAfterValidation('TerritoryName', 'HTML') });
        this.isOpenSearch = false;
        this.tempFlyOffData = null;
    }

    public onClickflyoff(e) {
        this.tempFlyOffData = e;
    }

    public ondblClickflyoff(e) {
        this.entity.setupProductDetailItemHierIncExcEntity.territoryCode = e.territoryCode
        this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = e.territoryName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    public onFlyOffOk() {
        if (!this.tempFlyOffData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    }

    public postClearFlyOffSearch(source) {
        this.entity.setupProductDetailItemHierIncExcEntity.territoryCode = this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = null;
    }

    public onClickSave() {
        if ((this.entity.setupProductDetailItemHierIncExcEntity.territoryCode == "" || !this.entity.setupProductDetailItemHierIncExcEntity.territoryCode) && (!this.entity.setupProductDetailItemHierIncExcEntity.marketGroupCode) &&
            (!this.entity.setupProductDetailItemHierIncExcEntity.financialSourceCode) && (!this.entity.setupProductDetailItemHierIncExcEntity.distChannelCode) &&
            (!this.entity.setupProductDetailItemHierIncExcEntity.labelCode)) {
            this.showMessage('Please select atleast one include/exclude criteria');
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == UserMessages.PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Include/Exclude?').subscribe(result => {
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

    public closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    setupProductDetailItemHierIncExcEntity: setupProductDetailItemHierIncExcEntity = new setupProductDetailItemHierIncExcEntity();
}

class setupProductDetailItemHierIncExcEntity {
    excludeIndicator: number = 0;
}

class AutoDataSource {
    marketGroupList: Array<ItemData>;
    financialSourcesList: Array<ItemData>
    distChannelList: Array<ItemData>;
    labelList: Array<ItemData>;
}