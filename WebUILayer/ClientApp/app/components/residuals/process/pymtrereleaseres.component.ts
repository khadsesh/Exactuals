import { Component, ViewContainerRef, Router, Input, EventEmitter, Output, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, Formats } from '../../common/constants';
import { RowClassArgs } from '@progress/kendo-angular-grid';

@Component({
    selector: 'pymtrerelease',
    templateUrl: './pymtrereleaseres.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)',
        '(click)': 'autoResizeDataContainers()'
    }
})
export class PymtRereleaseComponent extends BaseComponent {
    @Input('calledFrom') calledFrom: string;
    @Input('selectedIds') selectedIds: string;
    @Input('stakeHolderId') stakeHolderId: any;
    @Input('payeeStakeHolderId') payeeStakeHolderId: any;
    @Output('onClickCancel')
    onClickCancel = new EventEmitter<any>();
    @Output('onClickClose')
    onClickClose = new EventEmitter<any>();
    showReleaseDate: boolean = true;
    selectedReleaseDate: Date = null;
    releaseDate: string = null;
    public amtFieldsIds: any = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnInit() {
        this.setGridModel();
        if (this.calledFrom == "Rerelease" || this.calledFrom == "Unhold" || this.calledFrom == "TalentLookupUnhold")
            this.onChangeReleaseDate(new Date());
        else if (this.calledFrom == "SetupTalentLookupHold" || this.calledFrom == "Hold") {
            this.showReleaseDate = false;
            this.onClickSubmit();
        }

        if (this.calledFrom == "Hold" || this.calledFrom == "TalentLookupHold" || this.calledFrom == "TalentLookupHold")
            this.config.rowCallback = this.changeGridRowColor;
    }

    public setGridModel() {
        this.amtFieldsIds = [];
        if (this.calledFrom == "TalentLookupUnhold" || this.calledFrom == "TalentLookupHold") {
            this.GridModel.splice(this.GridModel.findIndex(i => i.title === "Rearranged"), 1);
            this.GridModel.splice(this.GridModel.findIndex(i => i.title === "Type"), 1);
        }
        else if (this.calledFrom == "AdjRelease")
            this.GridModel.splice(this.GridModel.findIndex(i => i.title === "Rearranged"), 1);
        this.amtFieldsIds.push(this.GridModel.findIndex(i => i.title === "Amount"));
    }

    public onChangeReleaseDate(value) {
        this.selectedReleaseDate = value;
        this.releaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClearReleaseDate() {
        this.selectedReleaseDate = this.releaseDate = null;
    }

    public onClickSubmit() {
        if (this.showReleaseDate && !this.validateDate(this.releaseDate)) {
            if (this.releaseDate == Formats.DatePlaceHolder)
                this.releaseDate = null;
            else {
                this.showMessage("Invalid Release Date").subscribe(result => {
                    this.setFocusAfterValidation("releaseDate");
                });
                return;
            }
        }
        this.holdUnholdSubmit();
    }

    private holdUnholdSubmit() {
        this.isLoading = true;
        this.service.PostData({ calledFrom: this.calledFrom, transactionIds: this.selectedIds, stakeHolderId: this.stakeHolderId, payeeStakeHolderId: this.payeeStakeHolderId, releaseDate: this.releaseDate }, "ProcessPymt", "UpdatePymtStatus").subscribe(result => {
            if (result.json().message.status) {
                this.showReleaseDate = false;
                this.GridResult = result.json().entity.processPymtRereleaseList;
                this.loadData();
                this.autoResizeDataContainers();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    public onCloseClick() {
        this.onClickClose.emit();
    }

    public onCancelClick() {
        this.onClickCancel.emit();
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.errorIndicator == 'Y' };
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                d.periodEnding = d.periodEnding ? new Date(this.datePipe.transform(d.periodEnding, Formats.DateFormat)) : d.periodEnding;
            });
    }

    GridModel = [{ field: "status", title: "Status", width: 100, filterable: true },
    { field: "seriesTitle", title: "Series", width: 100, filterable: true },
    { field: "productTitle", title: "Product", width: 100, filterable: true },
    { field: "guildName", title: "Guild", width: 80, filterable: true },
    { field: "talentName", title: "Talent", width: 100, filterable: true },
    { field: "talentSSN", title: "SSN", width: 100, filterable: true },
    { field: "payeeName", title: "Payee", width: 100, filterable: true },
    { field: "payeeSSN", title: "FED ID", width: 100, filterable: true },
    { field: "legacyId", title: "EMP ID", width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "employeeType", title: "Type", width: 100, filterable: true },
    { field: "periodEnding", title: "Period End", width: 130, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "runNumber", title: "Run", width: 50, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "rearrangedRunNumber", title: "Rearranged", width: 120, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "grossAmount", title: "Amount", width: 90, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' }];
}