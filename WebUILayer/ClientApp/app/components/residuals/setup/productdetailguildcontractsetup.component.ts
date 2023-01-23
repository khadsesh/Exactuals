import { Component, ViewContainerRef, Router, NgZone, ElementRef, ViewChild, QueryList, ViewChildren } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'productdetail-guildcontractsetup',
    templateUrl: './productdetailguildcontractsetup.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ProductDetailGuildContractSetupComponent extends BaseComponent {
    private tempGuilPercentage: any;
    public selectedProduct: any;
    public guildUserDetail: any;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;
    @ViewChildren('guildPercent') guildPercent: QueryList<any>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = [];
    }

    ngOnInit() {
        this.selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
        this.guildUserDetail = JSON.parse(localStorage.getItem("guildUserDetail"));
        this.searchModel.actionType = ((this.guildUserDetail.jobTitle == "EXEC DIRECTOR" || this.guildUserDetail.jobTitle == "DIRECTOR" || this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "VICE PRESIDENT") && (this.guildUserDetail.departmentDesc == "RESIDUALS")) ? "Mgr" : "Prep";
        forkJoin([this.service.SearchDataForDetail({ ActionType: this.searchModel.actionType, ProductId: this.selectedProduct.productId }, this.controllerName),
        this.service.GetData({ winTagId: "NPRS2011" }, "SharedServices", "CheckScreenAccess"),
        this.service.GetData({ productId: this.selectedProduct.productId }, "SharedServices", "GetProductLowestLevelDetail")]).subscribe(results => {
            if (results[0].json().message.status) {
                this.entity.guildPercentageEntity = results[0].json().entity.guildPercentageEntity;
                this.GridResult = results[0].json().entity.calulationOptionsEntity;
                this.selectedProduct.lowestLevelIndicator = results[2].json().entity.lowestLevelIndicator;
                this.entity.guildPercentageEntity.forEach(item => { item.disableControls = item.setupCompleteDate ? true : false; item.guildPercent = item.guildPercent == 0.0000 ? null : item.guildPercent });
                this.loadData();
                this.autoResizeDataContainers();
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.searchModel.screenAccess = results[1].json().message.status ? results[1].json().message.outParam[0].paramValue : 'N';
            setTimeout(() => {
                if (this.guildPercent) {
                    this.guildPercent.map((i) => {
                        i.numericInput.nativeElement.setAttribute('maxlength', 9);
                    });
                }
            });
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            if (this.secondSplitArea != undefined)
                this.config.height = this.secondSplitArea.nativeElement.offsetHeight - ((<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight + 50);
        });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((item) => { item.screenAccess = this.searchModel.screenAccess });
    }

    public onClickSave() {
        if (this.validateData()) {
            this.isLoading = true;
            this.entity.productId = this.selectedProduct.productId;
            this.disableSaveButton = true;
            this.service.InsertUpdateData({ GuildPercentageEntity: this.entity.guildPercentageEntity, ActionType: this.searchModel.actionType, ProductId: this.selectedProduct.productId, GuildRowString: this.entity.guildRowString, ContractMarketIds: this.entity.contractMarketIds }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    localStorage.setItem("product-detail-guildSetup-nav", "Success");
                    if (this.message.userMessages && this.message.userMessages[0].includes("WARNING")) {
                        this.showMessage(this.message.userMessages[0], "Guild/Contract Setup Warning").subscribe(result => {
                            this.onClickCancel();
                        });
                    }
                    else
                        this.onClickCancel();
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
                this.isLoading = false;
            }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
        }
    }

    public validateData() {
        if (this.searchModel.actionType == "Mgr") {
            for (let i = 0; i < this.entity.guildPercentageEntity.length; i++) {
                if (this.entity.guildPercentageEntity[i].contractVersionId == "") {
                    this.showMessage("Please select an item from Contract").subscribe(result => {
                        this.setFocusAfterValidation("contractList" + i);
                    });
                    return false;
                }
                if (this.entity.guildPercentageEntity[i].contractVersionId) {
                    if (this.entity.guildPercentageEntity[i].guildPercent == null) {
                        this.showMessage("Please enter Guild Percent").subscribe(result => {
                            this.setFocusAfterValidation("guildPercent" + i);
                        });
                        return false;
                    }
                }
                if (this.entity.guildPercentageEntity[i].guildPercent && this.entity.guildPercentageEntity[i].guildPercent != 0.0000 && (!this.entity.guildPercentageEntity[i].contractVersionId)) {
                    this.showMessage('Please select a contract version, if a percent is entered, or clear the percent').subscribe(result => {
                        this.setFocusAfterValidation("contractList" + i);
                    });
                    return false;
                }
                if ((this.entity.guildPercentageEntity[i].noObligationIndicator) && (this.getFirstItemDataFromContainer(this.entity.guildPercentageEntity[i].contractList) == "None" && this.entity.guildPercentageEntity[i].contractVersionId)) {
                    this.showMessage('Please uncheck no obligation to include a contract version');
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.guildPercentageEntity[i].guildPercent, 0, 100.0000, 'Guild Percent should range only between 0 and 100.0000', "guildPercent" + i))
                    return false;
            }
            if (!this.validateDoNotPay())
                return false;
            this.setGuildsAndContractMarketIds();
            return true;
        }
        else {
            for (let i = 0; i < this.entity.guildPercentageEntity.length; i++) {
                if (this.entity.guildPercentageEntity[i].contractVersionId == "") {
                    this.showMessage("Please select an item from Contract").subscribe(result => {
                        this.setFocusAfterValidation("contractList" + i);
                    });
                    return false;
                }
                if (this.entity.guildPercentageEntity[i].includeIndicator) {
                    if (this.entity.guildPercentageEntity[i].guildPercent == null) {
                        this.showMessage("Please enter Guild Percent").subscribe(result => {
                            this.setFocusAfterValidation("guildPercent" + i);
                        });
                        return false;
                    }
                }
                if (!this.entity.guildPercentageEntity[i].contractVersionId && this.entity.guildPercentageEntity[i].includeIndicator) {
                    this.showMessage('Please select a contract version, if you want to include the guild').subscribe(result => {
                        this.setFocusAfterValidation("contractList" + i);
                    });
                    return false;
                }
                if (!this.entity.guildPercentageEntity[i].includeIndicator && this.entity.guildPercentageEntity[i].guildPercent && this.entity.guildPercentageEntity[i].guildPercent != 0.0000) {
                    this.showMessage('Please check Include check box, if a percent is entered, or clear the percent').subscribe(result => {
                        this.setFocusAfterValidation("guildPercent" + i);
                    });
                    return false;
                }
                if (this.entity.guildPercentageEntity[i].noObligationIndicator && ((this.getFirstItemDataFromContainer(this.entity.guildPercentageEntity[i].contractList) == "None" && this.entity.guildPercentageEntity[i].contractVersionId) || this.entity.guildPercentageEntity[i].noObligationIndicator)) {
                    this.showMessage('Please uncheck no obligation to include a contract version');
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.guildPercentageEntity[i].guildPercent, 0, 100.0000, 'Guild Percent should range only between 0 and 100.0000', "guildPercent" + i))
                    return false;
            }
            if (!this.validateDoNotPay())
                return false;
            this.setGuildsAndContractMarketIds();
            return true;
        }
    }

    private validateDoNotPay() {
        if (this.GridResult)
            for (let j = 0; j < this.GridResult.length; j++) {
                if (!this.GridResult[j].resultingDefault && this.GridResult[j].doNotPayIndicator) {
                    this.showMessage('Cannot select "Do Not Pay" when the rule is not selected. Please select the rule or de-select "Do Not Pay" and try again.').subscribe(result => {
                        this.highlightedRows = [];
                        this.highlightedRows.push(j);
                        this.setGridScrollPosition();
                    });
                    return false;
                }
            }
        return true;
    }

    private setGuildsAndContractMarketIds() {
        this.entity.guildRowString = "";
        this.entity.contractMarketIds = "";
        this.tempGuilPercentage = [];
        if (this.entity.guildPercentageEntity) {
            if (this.searchModel.actionType == "Mgr") {
                this.entity.guildPercentageEntity.forEach((item, index) => {
                    this.entity.guildRowString = this.entity.guildRowString + item.stakeholderRoleId + '~' + (item.contractVersionId ? item.contractVersionId : "") + '~' + (item.contractVersionId ? "1" : "0") + '~' + (item.noObligationIndicator ? "1" : "0") + '~' + (item.setupCompleteDate ? item.setupCompleteDate : "") + '~' + (item.guildPercent ? item.guildPercent.toFixed(4) : "") + "|";
                    this.tempGuilPercentage[index] = item.guildPercent;
                });
            }
            else {
                this.entity.guildPercentageEntity.forEach((item, index) => {
                    this.entity.guildRowString = this.entity.guildRowString + item.stakeholderRoleId + '~' + (item.contractVersionId ? item.contractVersionId : "") + '~' + (item.noObligationIndicator ? "1" : "0") + '~' + (item.includeIndicator ? "1" : "0") + '~' + (item.guildPercent ? item.guildPercent.toFixed(4) : "") + "|";
                    this.tempGuilPercentage[index] = item.guildPercent;
                });
            }
        }
        if (this.GridResult)
            this.GridResult.forEach((item, index) => {
                if (item.resultingDefault)
                    this.entity.contractMarketIds = this.entity.contractMarketIds + (item.contractMarketId.toString().trim() + '|' + (item.doNotPayIndicator ? "1" : "0") + (index != this.GridResult.length - 1 ? '~' : ''));
            });
    }

    public onChangeAutocomplete(value, source, rowIndex) {
        if (value != "") {
            this.entity.guildPercentageEntity[rowIndex].contractVersionId = value;
            this.entity.guildPercentageEntity[rowIndex].selectedContract = this.getItemData(this.entity.guildPercentageEntity[rowIndex].contractList, value);
            if (source == "prepContractList")
                this.refreshPage(rowIndex, this.entity.guildPercentageEntity[rowIndex].contractVersionId, this.entity.guildPercentageEntity[rowIndex].selectedContract, this.entity.guildPercentageEntity[rowIndex].includeIndicator);
            else if (source == "mgrContractList") {
                if (this.entity.guildPercentageEntity[rowIndex].selectedContract) {
                    if (this.entity.guildPercentageEntity[rowIndex].contractVersionId)
                        this.entity.guildPercentageEntity[rowIndex].guildPercent;
                        //this.entity.guildPercentageEntity[rowIndex].guildPercent = 100.0000;
                    else
                        this.entity.guildPercentageEntity[rowIndex].guildPercent = null;
                    this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = false;
                }
                else {
                    this.entity.guildPercentageEntity[rowIndex].guildPercent = null;
                    this.entity.guildPercentageEntity[rowIndex].completeIndicator = false;
                    this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = true;
                }
                this.refreshPage(rowIndex, this.entity.guildPercentageEntity[rowIndex].contractVersionId, this.entity.guildPercentageEntity[rowIndex].selectedContract);
            }
        }
        else
            this.entity.guildPercentageEntity[rowIndex].contractVersionId = this.entity.guildPercentageEntity[rowIndex].selectedContract = "";
    }
    

    public onClickCheckBox(rowIndex, source) {
        if (source == "complete") {
            if (this.entity.guildPercentageEntity[rowIndex].completeIndicator) {
                if (this.entity.guildPercentageEntity[rowIndex].guildPercent == null) {
                    this.showMessage("Please enter guild percent").subscribe(result => {
                        this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = true;
                        this.entity.guildPercentageEntity[rowIndex].setupCompleteDate = this.ConvertToStringDateFormatFullLength(new Date());;
                    });
                    return;
                }
                this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = true;
                this.entity.guildPercentageEntity[rowIndex].setupCompleteDate = this.ConvertToStringDateFormatFullLength(new Date());;
            }
            else {
                this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = false;
                this.entity.guildPercentageEntity[rowIndex].setupCompleteDate = "";
            }
        }
        else
            this.refreshPage(rowIndex, this.entity.guildPercentageEntity[rowIndex].contractVersionId, this.entity.guildPercentageEntity[rowIndex].selectedContract, this.entity.guildPercentageEntity[rowIndex].includeIndicator);
    }

    private refreshPage(rowIndex = null, contractVersionId = null, selectedContract = null, includeIndicator = null) {
        this.searchModel.guildStakeholderRoleIds = "";
        if (includeIndicator != null) {
            if (includeIndicator) {
                this.entity.guildPercentageEntity[rowIndex].guildPercent = 100.0000;
                this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = false;
            }
            else {
                this.entity.guildPercentageEntity[rowIndex].guildPercent = null;
                this.entity.guildPercentageEntity[rowIndex].disableGuildPercent = true;
            }
        }
        for (let i = 0; i < this.entity.guildPercentageEntity.length; i++) {
            if (this.entity.guildPercentageEntity[i].contractVersionId == "") {
                setTimeout(() => {
                    this.showMessage("Please select an item from Contract").subscribe(result => {
                        this.setFocusAfterValidation("contractList" + i);
                    });
                });
                return;
            }
            if (this.entity.guildPercentageEntity[i].stakeholderRoleId) { this.searchModel.guildStakeholderRoleIds = this.searchModel.guildStakeholderRoleIds + "~" + this.entity.guildPercentageEntity[i].stakeholderRoleId }
        }
        this.isLoading = true;
        this.setGuildsAndContractMarketIds();
        this.gridData = null;
        this.GridResult = null;
        this.service.InsertUpdateData({ Mode: "Refresh", ActionType: this.searchModel.actionType, ProductId: this.selectedProduct.productId, GuildRowString: this.entity.guildRowString, ContractMarketIds: this.entity.contractMarketIds, GuildStakeholderRoleIds: this.searchModel.guildStakeholderRoleIds }, this.controllerName).subscribe(result => {
            if (result.json().status) {
                this.entity.guildPercentageEntity = result.json().outParam.guildPercentageEntity;
                this.GridResult = result.json().outParam.calulationOptionsEntity;
                this.entity.guildPercentageEntity[rowIndex].contractVersionId = contractVersionId;
                this.entity.guildPercentageEntity[rowIndex].selectedContract = selectedContract;
                if (includeIndicator != null)
                    this.entity.guildPercentageEntity[rowIndex].includeIndicator = includeIndicator;
                this.entity.guildPercentageEntity.forEach((item, index) => { item.disableControls = item.setupCompleteDate ? true : false; item.guildPercent = this.tempGuilPercentage[index] });
                this.loadData();
                this.autoResizeDataContainers();
            }
            else
                this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickCancel() {
        localStorage.removeItem("guildUserDetail");
        this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'guild', title: 'Guild', width: 46, filterable: true },
    { field: 'r2MGroupDescription', title: 'R2M Group', width: 185, filterable: true },
    { field: 'productLength', title: 'Length', width: 80, filterable: true },
    { field: 'resultingDefault', title: 'Select', width: 50, alignment: 'text-center', template: '<input type="checkbox"[checked] = "dataItem.resultingDefault" />' },
    { field: 'doNotPayIndicator', title: 'Do Not Pay', width: 71, alignment: 'text-center', template: '<input type="checkbox"[checked] = "dataItem.doNotPayIndicator" />' },
    { field: 'formulaCode', title: 'Formula', width: 65, filterable: true },
    { field: 'formulaDescription', title: 'Formula Description', width: 235, filterable: true },
    { field: 'marketComment', title: 'Comment', width: 295, filterable: true }];
}

class Entity { }