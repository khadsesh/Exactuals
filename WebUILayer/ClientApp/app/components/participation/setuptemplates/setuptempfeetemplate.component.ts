import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApplicationId, ApiActionName, Formats } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';

@Component({
    selector: 'setup-templates-fee-template',
    templateUrl: './setuptempfeetemplate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesFeeTemplateComponent extends BaseComponent {
    private terrTempDescTypeData: Array<ItemData>;
    private actionType: string = '';
    private feeTemplateId: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-templates-fee-template';
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocomplete();
        this.getGridData({});
    }

    ngDoCheck() {        
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocomplete() {
        this.autoservice.GetListItemData({ itemData: 'N', itemValue: ApplicationId.Participation }, ApiActionName.GetTemplateTerritoryList).subscribe(result => {
            this.terrTempDescTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }


    public postonSelectGridRow(e) {
        this.getDetail();
    }

    public postonDoubleClickGridRow(e) {
        this.getDetail();
    }

    private getDetail() {
        this.feeTemplateId = this.entity.feeTemplateId;
        this.getGridSelectedRecord({ feeTemplateId: this.feeTemplateId });
    }

    public postSelectedRecord() {
        this.entity.feeTemplateId = this.feeTemplateId;
        if (this.actionType == 'SaveAs') {
            this.entity.feeTemplateDescriptionSaveAs = this.entity.feeTemplateDescription;
            this.entity.feeTemplateDescription = 'copy of ' + this.entity.feeTemplateDescription;
            this.disableAllButtons();
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
        }
        else {
            this.entity.effectiveDate = this.ConvertToDateFormat(this.entity.effectiveDateFormatted);
            this.entity.expirationDate = this.ConvertToDateFormat(this.entity.expirationDateFormatted);
            this.entity.territoryTemplateDescription = this.getItemData(this.terrTempDescTypeData, this.entity.territoryTemplateId, null);
        }
    }

    private onClickButtonAction(mode) {
        if (!this.selectedRow) {
            this.showMessage('Please select a Fee Template');
            return;
        }
        if (mode == "Save As") {
            this.actionType = 'SaveAs';
            this.getGridSelectedRecord({ feeTemplateId: this.feeTemplateId, actionType: this.actionType });
        }
        if (mode == "Fee Item") {
            localStorage.setItem("setupTempFeeItemMetaData", JSON.stringify({ feeTemplateId: this.feeTemplateId, territoryTemplateId: this.entity.territoryTemplateId, feeTemplateDescription: this.entity.feeTemplateDescription }));
            this.globalSettings.currentScreen.routelink = "/participation/setup-templates-fee-item";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    private onClickCancel() {
        this.close();
        if (this.actionType == 'SaveAs') {
            this.entity.feeTemplateDescription = this.entity.feeTemplateDescriptionSaveAs;
            this.entity.feeTemplateDescriptionSaveAs = null;
            this.actionType = null;
        }
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickSave() {
        if (!this.actionType) {
            if (this.entity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.effectiveDate))
                return;
            if (this.entity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.expirationDate))
                return;
            if (!this.validateDate(this.entity.expirationDateFormatted)) {
                if (this.entity.expirationDateFormatted == Formats.DatePlaceHolder)
                    this.entity.expirationDateFormatted = null;
                else {
                    this.showMessage("Invalid Expiration Date ").subscribe(result => {
                        this.setFocusAfterValidation("expirationDate");
                    });
                    return;
                }
            }
            if (this.entity.effectiveDate && this.entity.expirationDate && this.entity.expirationDate < this.entity.effectiveDate) {
                this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
            this.isLoading = true;
            this.disableSaveButton = true;
        }
        this.entity.actionType = this.actionType;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postonDeleteGridRow() {
        this.getGridData({});
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public onChangeEffectiveDate(value) {
        this.entity.effectiveDate = value;
        this.entity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onChangeExpirationDate(value) {
        this.entity.expirationDate = value;
        this.entity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.effectiveDate = this.entity.effectiveDateFormatted = undefined;
    }

    private onClearExpirationDate() {
        this.entity.expirationDate = this.entity.expirationDateFormatted = undefined;
    }

    private onTerritoryDescChange(value) {
        this.entity.territoryTemplateId = value;
        this.entity.territoryTemplateDescription = this.getItemData(this.terrTempDescTypeData, this.entity.territoryTemplateId, null);
    }

    private onClickReturn() {
        this.entity.actionType = this.actionType = null;
        this.onReturn();
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDateFormatted != null)
                d.effectiveDateFormatted = new Date(this.datePipe.transform(d.effectiveDateFormatted, Formats.DateFormat));
            if (d.expirationDateFormatted != null)
                d.expirationDateFormatted = new Date(this.datePipe.transform(d.expirationDateFormatted, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'feeTemplateDescription', title: 'Description', width: 275, filterable: true },
    { field: 'effectiveDateFormatted', title: 'Effective Date', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date', },
    { field: 'expirationDateFormatted', title: 'Expiration Date', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date', }]
}

class Entity {
    feeTemplateId: number;
    feeTemplateDescription: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    effectiveDate: Date;
    expirationDate: Date;
    territoryTemplateDescription: string;
    territoryTemplateId: number;
    actionType: string;
}