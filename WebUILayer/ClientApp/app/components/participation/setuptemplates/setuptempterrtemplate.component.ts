import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApplicationId, Formats, UserMessages } from '../../common/constants';

@Component({
    selector: 'setup-templates-terr-template',
    templateUrl: './setuptempterrtemplate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesTerrTemplateComponent extends BaseComponent {
    private dialogMode: string = '';
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-templates-terr-template';
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ listNull: this.entity.listNull, ApplicationId: this.entity.applicationId });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }


    private onClickButtonAction(mode) {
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
                this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template-territory";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "Template Management":
                this.setMetadataBeforeChildNav();
                this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template-mgmt";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            default: break;
        }
    }

    private setMetadataBeforeChildNav() {
        localStorage.setItem("setupTempTerrTempMetaData", JSON.stringify({ "territoryTemplateId": this.selectedRow.dataItem.territoryTemplateId, "territoryTemplateDescription": this.selectedRow.dataItem.territoryTemplateDescription }));
    }

    private onClearEffectiveDate() {
        this.entity.effectiveDate = this.entity.effectiveDateFormatted = undefined;
    }

    private onClearExpirationDate() {
        this.entity.expirationDate = this.entity.expirationDateFormatted = undefined;
    }

    private onChangeEffectiveDate(value) {
        this.entity.effectiveDate = value;
        this.entity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeExpirationDate(value) {
        this.entity.expirationDate = value;
        this.entity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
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
        this.getGridData({ listNull: this.entity.listNull, ApplicationId: this.entity.applicationId });
    }

    public postonDeleteGridRow() {
        this.getGridData({ listNull: this.entity.listNull, ApplicationId: this.entity.applicationId });
    }

    private onClickSave() {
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
        this.onClickSaveRecord(this.entity);
    }

    private onClickCancel() {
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
    { field: 'effectiveDateFormatted', title: 'Effective Date', width: 100, filterable: true, filter: "date", format: "{0:d}" },
    { field: 'expirationDateFormatted', title: 'Expiry Date', width: 100, filterable: true, filter: "date", format: "{0:d}" }]
}

class Entity {
    listNull: string = "Y";
    territoryTemplateId: number;
    territoryTemplateDescription: string;
    effectiveDateFormatted: string
    effectiveDate: Date;
    expirationDateFormatted: string;
    expirationDate: Date;
    applicationId: number = ApplicationId.Participation;
    saveAs: boolean = false;
}