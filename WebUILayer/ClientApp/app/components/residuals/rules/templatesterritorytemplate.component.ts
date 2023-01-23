import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApplicationId, Formats, UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'templates-territory-template',
    templateUrl: './templatesterritorytemplate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class TemplatesTerritoryTemplateResComponent extends BaseComponent {
    private dialogMode: string = '';
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Territory Template", itemValue: "/residuals/rules/templates-territory-template" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ listNull: 'Y', ApplicationId: this.entity.applicationId });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public onClickButtonAction(mode) {
        if (!this.selectedRow) {
            this.showMessage('Please select a Territory Template');
            return;
        }
        switch (mode) {
            case "Save As":
                this.entity.saveAs = true;
                this.entity.territoryTemplateDescriptionSaveAs = this.entity.territoryTemplateDescription;
                this.entity.territoryTemplateDescription = null;
                this.onClickUpdateRecord();
                this.dialogMode = mode;
                break;
            case "Territory":
                this.setMetadataBeforeChildNav();
                this.globalSettings.currentScreen.routelink = "/residuals/rules/templates-territory-template-territory";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            default: break;
        }
    }

    private setMetadataBeforeChildNav() {
        localStorage.setItem("selectedTerritory", JSON.stringify({ "territoryPercentageTemplateId": this.selectedRow.dataItem.territoryTemplateId, "territoryPercentageTemplateDesc": this.selectedRow.dataItem.territoryTemplateDescription }));
    }

    public onClearDate(source) {
        switch (source) {
            case "effectiveDate":
                this.entity.effectiveDate = this.entity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.expirationDate = this.entity.expirationDateFormatted = null;
                break;
            default: break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.effectiveDate = value;
                this.entity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.expirationDate = value;
                this.entity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ territoryTemplateId: this.entity.territoryTemplateId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ territoryTemplateId: this.entity.territoryTemplateId });
    }

    public postSelectedRecord() {
        this.entity.effectiveDate = this.ConvertToDateFormat(this.entity.effectiveDateFormatted);
        this.entity.expirationDate = this.ConvertToDateFormat(this.entity.expirationDateFormatted);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ listNull: 'Y', ApplicationId: this.entity.applicationId });
    }

    public postonDeleteGridRow() {
        this.getGridData({ listNull: 'Y', ApplicationId: this.entity.applicationId });
    }

    public onClickSave() {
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
            this.showMessage(UserMessages.ExpirationDateError);
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.close();
                this.postInsertUpdateGrid();
                if (this.message.userMessages.length == 1)
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                var userMessages: Array<string> = [];
                this.message.userMessages.map((d) => {
                    if (d.trim().length > 0)
                        userMessages.push(d);
                });
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, userMessages);
            }
            this.isLoading = false;
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    }

    public onClickCancel() {
        this.close();
        if (this.entity.saveAs) {
            this.entity.saveAs = false;
            this.entity.territoryTemplateDescription = this.entity.territoryTemplateDescriptionSaveAs;
            this.entity.territoryTemplateDescriptionSaveAs = null;
        }
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord()
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDateFormatted != null)
                d.effectiveDateFormatted = new Date(this.datePipe.transform(d.effectiveDateFormatted, Formats.DateFormat));
            if (d.expirationDateFormatted != null)
                d.expirationDateFormatted = new Date(this.datePipe.transform(d.expirationDateFormatted, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'territoryTemplateDescription', title: 'Template Name', width: 150, filterable: true },
    { field: 'effectiveDateFormatted', title: 'Effective Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'expirationDateFormatted', title: 'Expiry Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" }]
}

class Entity {
    applicationId: number = ApplicationId.RESIDUALS;
    saveAs: boolean = false;
}