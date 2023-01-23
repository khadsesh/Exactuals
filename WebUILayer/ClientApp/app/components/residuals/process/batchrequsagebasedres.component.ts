import { Component, ViewContainerRef, Router, EventEmitter, Output, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ResidualProcessInitiate } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'batchreq-usagebased-res',
    templateUrl: './batchrequsagebasedres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchReqUsageBasedResComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    public tempFlyoffRow: any;
    public autoDataSource: AutoDataSource;
    public disableRun: boolean = false;
    @Input('kpScrollHeight') public kpScrollHeight;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.controllerName = "ProcessInitiate";
        this.entity.usageIndicator = 1;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.fillAutocomplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'RES_CALC_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({ itemValue: this.entity.productId, Sort: 1 }, ApiActionName.GetRunTypeList),
        ]).subscribe(results => {
            let tempItemCatData = [];
            results[0].json().forEach(d => {
                if (d.itemData.toUpperCase() == "CALCULATION")
                    tempItemCatData.push(d);
            });
            this.autoDataSource.calculationTypeList = tempItemCatData;
            this.autoDataSource.guildList = results[1].json();
            this.autoDataSource.runList = results[2].json();
            this.onChangeAutoComplete('0', 'run');
            this.onChangeAutoComplete(ResidualProcessInitiate.ReportGroupCode, 'calculationType');
            this.onChangeAutoComplete({ itemData: "Immediate", itemValue: 0 }, 'processingMode');
            this.onChangeMultiselect(this.autoDataSource.guildList);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch(source) {
        this.entity.productId = this.entity.productTitle = this.entity.productStr = null;
        this.autoDataSource.runList = [];
        this.autoDataSource.runList.push({ itemData: "Select One (0 Option(s))", itemValue: '0' });
        this.onChangeAutoComplete('0', 'run');
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.isLoading = true;
        this.entity.productId = e.dataItem.productId;
        this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.updateProductLocalStorage(e);
        this.entity.productStr = e.dataItem.productId + '~';
        forkJoin([this.autoservice.GetListItemData({ itemValue: this.entity.productId, Sort: 1 }, ApiActionName.GetRunTypeList),
        this.service.SearchDataForDetail({ productId: this.entity.productId, SeriesIndicator: 1 }, this.controllerName)]).subscribe(results => {
            this.autoDataSource.runList = results[0].json();
            this.entity.productType = results[1].json().entity.productType;
            this.entity.pictureNumber = results[1].json().entity.pictureNumber;
            this.onChangeAutoComplete('0', 'run');
            this.disableRun = this.entity.productType != "SEASON" && this.entity.pictureNumber != "SERIES" ? false : true;
            this.isLoading = false;
            }, errData => { this.isLoading = false });
        this.globalProdSearch.openGlobalProdSearch(false);
        this.closeSearch();
    }

    public closeSearch() {
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.tempFlyoffRow = null;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onChangeAutoComplete(value, mode: string) {
        switch (mode) {
            case "calculationType":
                this.entity.calculationTypeCode = value ? value : null;
                this.entity.calculationDesc = this.getItemData(this.autoDataSource.calculationTypeList, value, null);
                break;
            case "processingMode":
                this.entity.processCode = value.itemValue;
                this.entity.processingModeDesc = value;
                break;
            case "autoPrint":
                this.entity.autoPrintCode = value ? value : null;
                this.entity.autoPrintDesc = this.getItemData(this.autoDataSource.autoPrintList, value, null);
                break;
            case "run":
                this.entity.runCode = value ? value : null;
                this.entity.runDesc = this.getItemData(this.autoDataSource.runList, value, null);
                this.entity.releaseToMarket = this.entity.runDesc.split('-')[1];
                this.entity.historical = this.entity.runCode.split('~')[1];
                this.entity.hH = this.entity.runCode.split('~')[2];
                this.entity.runId = this.entity.runCode.split('~')[0] == '0' ? null : this.entity.runCode.split('~')[0];
                break;
            default:
                break;
        }
    }

    public onChangeMultiselect(value) {
        [this.entity.guildDesc, this.entity.guildStr] = this.prepareMultiselectValue(value);
    }

    public validate() {
        if (!this.entity.calculationTypeCode) {
            this.showMessage('Please select an item from Calculation Type').subscribe(result => {
                this.setFocusAfterValidation("calculation");
            });
            return false;
        }
        if (!this.disableRun) {
            if (!this.entity.runId) {
                this.showMessage('Please select a Run Number from the list.').subscribe(result => {
                    this.setFocusAfterValidation("run");
                });
                return false;
            }
            return true;
        }
        return true;
    }

    public onClickSave() {
        if (this.validate()) {
            this.isLoading = true;
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.onSaveSuccess.emit(this.message);
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }

    }

    closeChild() {
        this.onclickCancel.emit();
    }
}

class AutoDataSource {
    calculationTypeList: Array<ItemData> = [];
    guildList: Array<ItemData> = [];
    runList: Array<ItemData> = [];
    processingModeList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 0, itemData: 'Immediate' },
    { itemValue: 1, itemData: 'Overnight' },
    { itemValue: 2, itemData: 'Weekend' }];
    autoPrintList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 0, itemData: 'None' },
    { itemValue: 1, itemData: 'Overnight' },
    { itemValue: 2, itemData: 'Weekend' }];
}

class Entity { }