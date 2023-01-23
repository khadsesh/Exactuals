import { Component, ViewContainerRef, Router, EventEmitter, Output, ViewChild, Renderer2, NgZone, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, RowClassArgs } from "../../kendo.component";
import { forkJoin } from "rxjs/observable/forkJoin";
import { ApiActionName, UserMessages, UploadUsageConstant, AppsettingsModel, Formats, ToasterType } from "../../common/constants";
import { Subscription } from "rxjs/Subscription";

@Component({
    selector: 'usage-singleupdate-res',
    templateUrl: './usagesingleupdateres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class UsageSingleUpdateResComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @ViewChild("runNumber") runNumber: any;
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    private flyoffRowIndex: number;
    private maxRowPerPage: number = 10;
    public autoDataSource: AutoDataSource;
    public flyOffMode: string = "";
    public dialogTitle: string = "";
    private tempFlyoffRow: any;
    private appsettingsData = new AppsettingsModel();
    private subscriptions: Subscription[] = [];
    @Input('parentProductId') parentProductId;
    @Input('parentProductTitle') parentProductTitle;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch, private ngZone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.entity.Flag = this.ActionFlags.Add;
        this.controllerName = "QueueUsage";
        this.entity.usageIndicator = 2;
        this.mode = UserMessages.PageModeAdd;
        this.config.rowCallback = this.changeGridRowColor;
    }

    ngOnInit() {
        forkJoin([this.autoservice.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMFMList),
        this.autoservice.GetListItemData({ ItemData: "RES_UTRACK_CANCEL" }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.GetDatafromJSONFile("ClientConfiguration"),
        ]).subscribe(results => {
            this.appsettingsData = results[2].json();
            let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            this.entity.uploadReportUrl = strReportServer[0] + '/Reports/Pages/Report.aspx?ItemPath=%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + "%2f" + "Residuals" + "%2fAirdates";
            this.entity.errorReportUrl = strReportServer[0] + '/Reports/Pages/Report.aspx?ItemPath=%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + "%2f" + "Residuals" + "%2fUsage+Upload+Errors";
            this.autoDataSource.completeR2MList = results[0].json();
            this.autoDataSource.cancellationReasonList = results[1].json();
            this.autoDataSource.r2MList = this.autoDataSource.completeR2MList.filter(item => { if ((item.itemValue.substring(0, 2) == "NW") || (item.itemValue.substring(0, 2) == "SY") || (item.itemValue.substring(0, 2) == "FX") || (item.itemValue.substring(0, 2) == "PT") || (item.itemValue.substring(0, 2) == "BC")) return item });
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.ngZone.runOutsideAngular(() => {
            this.resizeFlyOffSearch(70, this.renderer);
        });
    }

    public onClickRadio(source) {
        switch (source) {
            case "singleUpdate":
                this.entity.showMassUpdateDetailPanel = false;
                this.clearFlyOffSearchCustom(null, null, "productMass");
                this.setProductDetailsForAdd(source);
                break;
            case "massUpdate":
                this.entity.showSingleUpdateDetailPanel = false;
                this.onChangeAutoComplete("SY", null, "runGroup");
                this.setProductDetailsForAdd(source);
                break;
            case "uploadUsage":
                this.entity.showMassUpdateDetailPanel = false;
                this.entity.showSingleUpdateDetailPanel = false;
                break;
            default: break;
        }
    }

    private setProductDetailsForAdd(source) {
        if (this.mode == "Add" && this.parentProductId && this.parentProductTitle) {
            if (source == "singleUpdate") {
                this.entity.queueUsageSingleUpdateEntity.productId = this.parentProductId;
                this.entity.queueUsageSingleUpdateEntity.productTitle = this.parentProductTitle;
                this.onBlurEpisodeNumber(source);
            }
            else if (source == "massUpdate") {
                this.entity.productId = this.parentProductId;
                this.entity.productTitle = this.parentProductTitle;
                this.entity.currentPage = 1;
                this.getPageData();
            }
        }
    }

    public onBlurEpisodeNumber(source) {        
        switch (source) {
            case "singleUpdate":  
                if (this.entity.queueUsageSingleUpdateEntity.episodeNumber != null || this.entity.queueUsageSingleUpdateEntity.productId) {                
                    this.onChangeAutoComplete("NWPT", null, "r2M");
                    this.entity.showSingleUpdateDetailPanel = true;
                    setTimeout(() => { this.runNumber.numericInput.nativeElement.setAttribute('maxlength', 5); }, 100);
                }
                break;
            case "massUpdate":
                if (this.entity.episodeNumber != null) {
                    this.clearFlyOffSearchCustom(null, null, "productMass");
                    this.entity.currentPage = 1;
                    this.getPageData();
                }
                break;
            default: break;
        }
    }

    public onClickPreviousNext(mode) {
        if (this.validateMassUpdateSave()) {
            this.isLoading = true;
            this.getMassUpdateString();
            this.entity.calledFrom = "MassUpdate";
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    mode == 'Previous' ? this.entity.currentPage-- : this.entity.currentPage++;
                    this.entity.mode = this.mode == "Add" ? "Add" : null;
                    this.getPageData();
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    private getPageData() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ ProductId: this.entity.productId, EpisodeNumber: this.entity.episodeNumber, RunGroupCode: this.entity.runGroupCode, CurrentPage: this.entity.currentPage, CalledFrom: "MassDetail" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.queueUsageMassUpdateEntityList;
                this.entity.currentPage = result.json().entity.currentPage;
                this.entity.pageCount = result.json().entity.pageCount;
                this.autoDataSource.filteredRunGroupList = this.autoDataSource.completeR2MList.filter(item => { if ((this.entity.runGroupCode == "SY" && item.itemValue.substring(0, 2) == "NW") || (this.entity.runGroupCode == "SY" && item.itemValue.substring(0, 2) == "SY") || (this.entity.runGroupCode == "PT" && item.itemValue.substring(0, 2) == "PT") || (this.entity.runGroupCode == "FXPT" && item.itemValue.substring(0, 2) == "FX") || (this.entity.runGroupCode == "BC" && item.itemValue.substring(0, 2) == "BC")) return item });
                this.GridResult.forEach((dataItem, index) => {
                    dataItem.myIndex = index;
                    if (dataItem.runNumber)
                        dataItem.disableRunNumber = true;
                    else {
                        if (dataItem.myIndex == 0) {
                            if (this.entity.prevRunNumber != null) {
                                dataItem.runNumber = this.entity.prevRunNumber + 1;
                                dataItem.r2MCode = this.entity.prevR2MCode;
                                dataItem.selectedr2MMass = this.entity.prevSelectedr2MMass;
                                dataItem.historicalIndicator = this.entity.prevHistoricalIndicator;
                                dataItem.nonUtrackIndicator = this.entity.prevNonUtrackIndicator;
                                dataItem.oneThirdHouseholdIndicator = this.entity.prevOneThirdHouseholdIndicator;
                                dataItem.callLetter = this.entity.prevCallLetter;
                            }
                            else dataItem.runNumber = 1;
                        }
                        if (dataItem.myIndex == (this.maxRowPerPage - 1))
                            this.enableDisableNext();
                    }
                    if (dataItem.r2MCode)
                        this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.filteredRunGroupList,dataItem.r2MCode), dataItem, "r2MMass");
                    else {   
                        if(this.autoDataSource.filteredRunGroupList)                     
                        {
                            dataItem.selectedr2MMass = this.autoDataSource.filteredRunGroupList[0];
                            dataItem.r2MCode = dataItem.selectedr2MMass.itemValue;
                        }
                    }
                    if (dataItem.telecastDateFormatted) {
                        dataItem.telecastDate = this.ConvertToDateFormat(dataItem.telecastDateFormatted);
                        dataItem.telecastDateDash = this.convertToDashSeparatedDate(dataItem.telecastDate);
                    }
                });
                this.getProductData();
            }
        }, errData => { this.isLoading = false });
    }

    private convertToDashSeparatedDate(dt: Date) {
        var month = dt.getMonth() + 1;
        var date = dt.getDate();
        if (month.toString().length == 1)
            var monthString = "0" + month.toString();
        else monthString = month.toString();
        if (date.toString().length == 1)
            var dateString = "0" + date.toString();
        else dateString = date.toString();
        return dt.getFullYear() + '-' + monthString + '-' + dateString;
    }

    private getProductData() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ ProductId: this.entity.productId, EpisodeNumber: this.entity.episodeNumber, R2MCode: 'get mfm_cd and product_length', CalledFrom: "TriggerDetail" }, this.controllerName),
        this.service.SearchDataForDetail({ productId: this.entity.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch")]).subscribe(results => {
            this.entity.productLengthCode = results[0].json().entity ? results[0].json().entity.productLengthCode : null;
            this.entity.mfmCode = results[0].json().entity ? results[0].json().entity.mfmCode : null;
            if (results[1].json().entity && results[1].json().entity.type == "TITLE") {
                this.entity.combinedProduct = results[1].json().entity.productTitle;
                if (results[1].json().entity && results[1].json().entity.productType)
                    this.entity.combinedProduct += " - " + results[1].json().entity.productType;
            }
            else {
                this.entity.combinedProduct = results[1].json().entity ? results[1].json().entity.seasonTitle : "";
                if (results[1].json().entity && results[1].json().entity.episodeNumber)
                    this.entity.combinedProduct += " - " + results[1].json().entity.episodeNumber;
                if (results[1].json().entity && results[1].json().entity.episodeTitle)
                    this.entity.combinedProduct += " - " + results[1].json().entity.episodeTitle;
                if (results[1].json().entity && results[1].json().entity.productType)
                    this.entity.combinedProduct += " - " + results[1].json().entity.productType;
            }
            this.entity.combinedProduct = this.entity.combinedProduct == "" ? "No Match Found" : this.entity.combinedProduct;
            this.enableDisableNextPrevious();
            this.entity.showMassUpdateDetailPanel = true;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private enableDisableNextPrevious() {
        if (this.entity.currentPage != 1 && this.entity.pageCount > 1 && this.entity.currentPage != this.entity.pageCount) {
            this.disableNextButton = this.disablePrevButton = false;
        }
        else if (this.entity.currentPage == 1 && this.entity.pageCount > 1) {
            this.disableNextButton = false; this.disablePrevButton = true;
        }
        else if (this.entity.currentPage == this.entity.pageCount && this.entity.pageCount != 1) {
            this.disableNextButton = true; this.disablePrevButton = false;
        }
        else if (this.entity.pageCount == 1)
            this.disableNextButton = this.disablePrevButton = true;
        this.enableDisableNext();
    }

    public onClickNextEpisode() {
        if (!this.entity.episodeNumber && !this.entity.productId)
            this.showMessage('Please enter an episode number or select a product first');
    }

    private getMassUpdateString() {
        this.entity.UpdateString = "";
        this.GridResult.forEach(item => {
            if (item.runNumber || item.telecastDate) {
                this.entity.UpdateString += item.runId ? item.runId : "";
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.r2MCode ? item.r2MCode : "";
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.runNumber ? item.runNumber : "";
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.telecastDateDash ? item.telecastDateDash : "";
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.marketId ? item.marketId : "";
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.historicalIndicator == true ? 1 : 0;
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.nonUtrackIndicator == true ? 1 : 0;
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.oneThirdHouseholdIndicator == true ? 1 : 0;
                this.entity.UpdateString += "~";
                this.entity.UpdateString += item.cancellationCode ? item.cancellationCode : "";
                this.entity.UpdateString += "|"
            }
        });
    }

    public onClickSave() {
        if (this.entity.usageIndicator == 0) {
            if (this.entity.queueUsageSingleUpdateEntity.historicalIndicator == true) {
                if (this.entity.queueUsageSingleUpdateEntity.runNumber == null) {
                    this.showMessage("Please enter Historical Run Number when Historical Run is checked ").subscribe(result => {
                        this.setFocusAfterValidation("runNumber");
                    });
                    return;
                }
                else if (!this.numberRangeValidationWithFocus(this.entity.queueUsageSingleUpdateEntity.runNumber, 1, 9999, 'Historical Run Nbr should range only between 1 and 9,999', "runNumber"))
                    return false;
            }
            if (this.entity.queueUsageSingleUpdateEntity.historicalIndicator != true && this.entity.queueUsageSingleUpdateEntity.runNumber != null) {
                this.showMessage("Cannot have Historical Run Number when Historical run is not checked");
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "PT" && this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator != true) {
                this.showMessage("Pay TV runs has to be Non-Interfaced runs. Please select a market");
                this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator = true;
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "PT") {
                this.showMessage("Please select a market when adding/ editing a Pay TV run");
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator == true && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "SY") {
                this.showMessage("Please select a market when adding/editing a Non-Interface Run for Syndication");
                return;
            }
            this.entity.calledFrom = "SingleUpdate";
            this.SaveData();
        }
        if (this.entity.usageIndicator == 1) {
            if (this.validateMassUpdateSave()) {
                this.entity.calledFrom = "MassUpdate";
                this.getMassUpdateString();
                this.SaveData();
            }
        }
        if (this.entity.usageIndicator == 2) {
            this.entity.calledFrom = "UploadUsage";
            this.isLoading = true;
            this.service.InsertUpdateData({ fileContent: this.entity.fileContent, calledFrom: this.entity.calledFrom, Flag: this.entity.Flag, fileName: this.entity.fileName, uploadReportUrl: this.entity.uploadReportUrl, errorReportUrl: this.entity.errorReportUrl }, "QueueUsageUploadUsage").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage('Upload Complete', '', ToasterType.Success);
                    this.GridResult = result.json().outParam;
                    this.loadData();
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    private validateMassUpdateSave() {
        for (var i = 0; i < this.GridResult.length; i++) {
            if (!this.GridResult[i].runNumber && this.GridResult[i].telecastDate) {
                this.showMessage("Please enter Run Number").subscribe(result => {
                    this.setFocusAfterValidation("runNumberMass" + this.GridResult[i].myIndex);
                });
                return;
            }
            if (!this.numberRangeValidationWithFocus(this.GridResult[i].runNumber, 1, 999999999, 'Run Number should range only between 1 and 999999999', "runNumberMass" + i))
                return false;
            if (!this.GridResult[i].telecastDate && this.GridResult[i].runNumber) {
                this.showMessage("Please enter Telecast Date").subscribe(result => {
                    this.setFocusAfterValidation("airDate" + this.GridResult[i].myIndex);
                });
                return;
            }
            if (this.GridResult[i].telecastDate && !this.validateDate(this.GridResult[i].telecastDateFormatted)) {
                if (this.GridResult[i].telecastDateFormatted == Formats.DatePlaceHolder)
                    this.GridResult[i].telecastDateFormatted = null;
                else {
                    this.showMessage("Invalid Telecast Date").subscribe(result => {
                        this.setFocusAfterValidation("airDate" + this.GridResult[i].myIndex);
                    });
                    return;
                }
            }
            if (this.GridResult[i].cancellationCode && this.GridResult[i].r2MCode.substring(0, 2) == "PT" && this.GridResult[i].nonUtrackIndicator != true) {
                this.showMessage("Pay TV runs has to be Non- Interfaced runs.Please check Non- Interfaced checkbox and try again");
                return;
            }
            if (this.GridResult[i].runNumber != null && this.GridResult[i].marketId != null && this.GridResult[i].cancellationCode && this.GridResult[i].r2MCode.substring(0, 2) == 'PT') {
                this.showMessage("Please select a call letter when adding/editing a Pay TV run").subscribe(result => {
                    this.setFocusAfterValidation("callLetter" + this.GridResult[i].myIndex);
                });
                return;
            }
            if (this.GridResult[i].nonUtrackIndicator == true) {
                if (this.GridResult[i].runNumber != null && this.GridResult[i].marketId != null && this.GridResult[i].r2MCode.substring(0, 2) == 'SY') {
                    this.showMessage("Please select a call letter when adding/editing a Non-Interface Run for Syndication").subscribe(result => {
                        this.setFocusAfterValidation("callLetter" + this.GridResult[i].myIndex);
                    });
                    return;
                }
            }
        }
        if (this.GridResult[this.maxRowPerPage - 1] && this.GridResult[this.maxRowPerPage - 1].runNumber != null) {
            this.entity.prevRunNumber = this.GridResult[this.maxRowPerPage - 1].runNumber;
            this.entity.prevSelectedr2MMass = this.GridResult[this.maxRowPerPage - 1].selectedr2MMass;
            this.entity.prevR2MCode = this.GridResult[this.maxRowPerPage - 1].r2MCode;
            this.entity.prevHistoricalIndicator = this.GridResult[this.maxRowPerPage - 1].historicalIndicator;
            this.entity.prevNonUtrackIndicator = this.GridResult[this.maxRowPerPage - 1].nonUtrackIndicator;
            this.entity.prevOneThirdHouseholdIndicator = this.GridResult[this.maxRowPerPage - 1].oneThirdHouseholdIndicator;
            this.entity.prevCallLetter = this.GridResult[this.maxRowPerPage - 1].callLetter;
        }
        return true;
    }

    private SaveData() {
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

    public closeChild() {
        this.onclickCancel.emit();
    }

    public onChangeAutoComplete(value, dataItem, source) {
        switch (source) {
            case "r2M":
                this.entity.queueUsageSingleUpdateEntity.selectedR2M = this.getItemData(this.autoDataSource.r2MList, value, null);
                this.entity.queueUsageSingleUpdateEntity.r2MCode = value;
                this.isLoading = true;
                this.service.SearchDataForDetail({ ProductId: this.entity.queueUsageSingleUpdateEntity.productId, EpisodeNumber: this.entity.queueUsageSingleUpdateEntity.episodeNumber, R2MCode: this.entity.queueUsageSingleUpdateEntity.r2MCode, CalledFrom: "TriggerDetail" }, this.controllerName).subscribe(result => {
                    if (result.json().message.status)
                        this.entity.queueUsageSingleUpdateEntity.triggeringRun = result.json().entity.triggeringRun;
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            case "cancellation":
                this.entity.queueUsageSingleUpdateEntity.selectedCancellationReason = this.getItemData(this.autoDataSource.cancellationReasonList, value, null);
                this.entity.queueUsageSingleUpdateEntity.cancellationCode = value;
                break;
            case "runGroup":
                this.entity.selectedRunGroup = this.getItemData(this.autoDataSource.runGroupList, value, null);
                this.entity.runGroupCode = value;
                if (this.entity.productId || this.entity.episodeNumber) {
                    this.entity.currentPage = 1;
                    this.getPageData();
                }
                break;
            case "r2MMass":                
                [dataItem.r2MCode, dataItem.selectedr2MMass] = [value.itemValue,value];              
                this.enableDisableNext();
                if (this.entity.productLengthCode == 145 && (this.entity.mfmCode == "FXPT" || this.entity.runGroupCode == "NW")) {
                    if (dataItem.r2MCode == "SY" || dataItem.r2MCode == "NWLN")
                        dataItem.oneThirdHouseholdIndicator = true;
                    else dataItem.oneThirdHouseholdIndicator = false;
                }
                break;
            case "cancellationMass":
                [dataItem.cancellationCode, dataItem.selectedCancellationReason] = [value, this.getItemData(this.autoDataSource.cancellationReasonList, value)];
                break;
            default: break;
        }
    }

    public onFocusAutoCompleteR2MMass(dataItem) {
        if (dataItem.runNumber == null)
            if (dataItem.myIndex > 0 && this.GridResult[dataItem.myIndex - 1].telecastDate != null)
            {
                dataItem.runNumber = this.GridResult[dataItem.myIndex - 1].runNumber + 1;
                dataItem.selectedr2MMass = this.GridResult[dataItem.myIndex - 1].selectedr2MMass;               
                dataItem.r2MCode = this.GridResult[dataItem.myIndex - 1].r2MCode;
            }
            else if (dataItem.myIndex == 0)
                dataItem.runNumber = 1;
    }

    private enableDisableNext() {
        let runNumberCount: number = 0;
        this.GridResult.forEach(item => {
            if (item.runNumber != null)
                runNumberCount++;
        });
        if (runNumberCount == this.maxRowPerPage)
            this.disableNextButton = false;
        else this.disableNextButton = true;
    }

    public onClearDate(dataItem, source) {
        switch (source) {
            case "telecastDate":
                this.entity.queueUsageSingleUpdateEntity.telecastDate = this.entity.queueUsageSingleUpdateEntity.telecastDateFormatted = null;
                break;
            case "airDate":
                dataItem.telecastDate = dataItem.telecastDateFormatted = null;
                break;
        }
    }

    public onChangeDate(value, dataItem, source) {
        switch (source) {
            case "telecastDate":
                this.entity.queueUsageSingleUpdateEntity.telecastDate = value;
                this.entity.queueUsageSingleUpdateEntity.telecastDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "airDate":
                dataItem.telecastDate = value;
                dataItem.telecastDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                dataItem.telecastDateDash = this.convertToDashSeparatedDate(dataItem.telecastDate);
                break;
            default: break;
        }
    }

    public openFlyoffSearch(rowIndex, mode) {
        this.flyOffMode = mode;
        this.flyoffRowIndex = rowIndex;
        if (this.flyOffMode == 'productMass')
            this.entity.oldProductId = this.entity != null ? this.entity.productId : "";
        if (mode == "product" || mode == "productMass") {
            this.subscriptions = [];
            this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(row => {
                this.tempFlyoffRow = { dataItem: row };
                this.onFlyOffOk();
            }));
            this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
                this.ondblClickflyoff(row);
            }));
            this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(row => {
                this.subscriptions.forEach(subscription => subscription.unsubscribe());
            }));
            this.globalProdSearch.openGlobalProdSearch(true);
        }
    }

    public closeSearch(mode) {
        switch (this.flyOffMode) {
            case "product":
                setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
                break;
            case "marketSelection":
                setTimeout(() => { this.setFocusAfterValidation('territoryCode', 'HTML') });
                break;
            case "productMass":
                setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
                break;
            case "marketSelectionMass":
                setTimeout(() => { this.setFocusAfterValidation('callLetter' + this.flyoffRowIndex, 'HTML') });
                break;
            default: break;
        }
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
        if (mode == "product" || mode == "productMass") {
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
            this.globalProdSearch.openGlobalProdSearch(false);
        }
        if (mode == "productMass" && this.entity.episodeNumber != null)
            this.entity.episodeNumber = null;
        if (this.entity.productId != this.entity.oldProductId && mode == "productMass") {
            this.entity.currentPage = 1;
            this.getPageData();
        }
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "product":
                this.entity.queueUsageSingleUpdateEntity.productId = e.dataItem.productId;
                this.entity.queueUsageSingleUpdateEntity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                break;
            case "marketSelection":
                this.entity.queueUsageSingleUpdateEntity.marketId = e.dataItem.marketId;
                this.entity.queueUsageSingleUpdateEntity.callLetterDigitalId = e.dataItem.callLetterDigitalId;
                this.entity.queueUsageSingleUpdateEntity.territoryCode = e.dataItem.territoryCode;
                this.entity.queueUsageSingleUpdateEntity.parisAffiliation = e.dataItem.parisAffiliation;
                this.entity.queueUsageSingleUpdateEntity.parisMarket = e.dataItem.parisMarket;
                this.entity.queueUsageSingleUpdateEntity.callLetter = e.dataItem.callLetter;
                this.entity.queueUsageSingleUpdateEntity.timezone = e.dataItem.timezone;
                break;
            case "productMass":
                this.entity.productId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                break;
            case "marketSelectionMass":
                this.GridResult[this.flyoffRowIndex].callLetter = e.dataItem.callLetter;
                this.GridResult[this.flyoffRowIndex].marketId = e.dataItem.marketId;
                break;
            default: break;
        }
        this.closeSearch(this.flyOffMode);
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public clearFlyOffSearchCustom(event, dataItem, source) {
        switch (source) {
            case "product":
                this.entity.queueUsageSingleUpdateEntity.productId = this.entity.queueUsageSingleUpdateEntity.productTitle = null;
                break;
            case "marketSelection":
                this.entity.queueUsageSingleUpdateEntity.marketId = this.entity.queueUsageSingleUpdateEntity.callLetterDigitalId = this.entity.queueUsageSingleUpdateEntity.territoryCode = this.entity.queueUsageSingleUpdateEntity.parisAffiliation = this.entity.queueUsageSingleUpdateEntity.parisMarket = this.entity.queueUsageSingleUpdateEntity.callLetter = this.entity.queueUsageSingleUpdateEntity.timezone = null;
                break;
            case "productMass":
                this.entity.productId = this.entity.productTitle = null;
                break;
            case "marketSelectionMass":
                dataItem.callLetter = dataItem.marketId = null;
                break;
            default: break;
        }
        if (event)
            this.clearFlyOffSearch(event, source);
    }

    public onFileSelect(e) {
        var me = this;
        if (e.files[0].name.length > UploadUsageConstant.UsageMaxFileLength)
            this.showMessage(UserMessages.QueueUploadUsageFileLengthError);
        else if (e.files[0].name.indexOf(',') == -1) {
            me.entity.fileName = e.files[0].name;
            var reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.fileContent = reader.result;
            };
        }
        else
            this.showMessage(UserMessages.DSAdjusmentsFileNameError);
    }

    public onFileRemove(e) {
        this.entity.fileName = null;
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.comment != "Uploaded Successfully" };
    }

    GridModel = [{ field: 'picNumber', title: "Picnbr", width: 120, filterable: true },
    { field: 'r2MCode', title: 'R2m cd', width: 80, filterable: true },
    { field: 'runNumber', title: 'Run number #', width: 150, filterable: true },
    { field: 'telecastDate', title: 'Telecast Date', width: 100, filterable: true },
    { field: 'callLetter', title: 'Call Letter', width: 150, filterable: true },
    { field: 'comment', title: 'Comment', width: 250, filterable: true }];
}

class Entity {
    showSingleUpdateDetailPanel: Boolean = false;
    showMassUpdateDetailPanel: Boolean = false;
    queueUsageSingleUpdateEntity: QueueUsageSingleUpdateEntity = new QueueUsageSingleUpdateEntity();
}

class QueueUsageSingleUpdateEntity {
    nonUtrackIndicator: Boolean = false;
    oneThirdHouseholdIndicator: Boolean = false;
    historicalIndicator: Boolean = false;
}

class AutoDataSource {
    completeR2MList: Array<ItemData> = [];
    r2MList: Array<ItemData> = [];
    cancellationReasonList: Array<ItemData> = [];
    runGroupList: Array<ItemData> = [{ itemData: "Basic Cable", itemValue: "BC" }, { itemData: "Fox Prime Time", itemValue: "FXPT" }, { itemData: "Pay TV", itemValue: "PT" }, { itemData: "Syndication/Network", itemValue: "SY" }];
    filteredRunGroupList: Array<ItemData> = [];
}