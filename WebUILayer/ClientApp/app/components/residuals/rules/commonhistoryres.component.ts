import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent, ButtonPanelAccess } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { Formats } from '../../common/constants';

@Component({
    selector: 'commonhistoryres',
    templateUrl: './commonhistoryres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class CommonHistoryResComponent extends BaseComponent {
    private dynamicGridColumns: any = [];
    private fixedGridColumns: any = [];
    public GridModel: any = [];
    private backUrl: string;
    public amtFieldsIds = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
    }

    ngOnInit() {
        this.actualButtonPanelMatrix = new ButtonPanelAccess();
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getGrid();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private getGrid() {
        this.amtFieldsIds = [];
        if (localStorage.getItem("selectedGuild")) {
            if (this.currenturl == "/residuals/rules/minimums-initial-compensation-history") {
                this.backUrl = "/residuals/rules/minimums-initial-compensation";
                this.getInitialCompensationHistory();
            }
            else if (this.currenturl == "/residuals/rules/minimums-initial-compensation-by-job-category-history") {
                this.backUrl = "/residuals/rules/minimums-initial-compensation-by-job-category";
                this.getInitialCompensationHistory();
            }
            else {
                switch (this.currenturl) {
                    case "/residuals/rules/minimums-by-made-for-market-history":
                        this.backUrl = "/residuals/rules/minimums-by-made-for-market";
                        this.GridModel = [{ field: 'newContractTypeDescription', title: 'Contract Type', width: 150, filterable: true },
                        { field: 'versionEffectiveDate', title: 'Beginning Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDate', title: 'Ending Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'mfmCode', title: 'Made For Market', width: 100, filterable: true },
                        { field: 'r2MGroupCode', title: 'R2M', width: 100, filterable: true },
                        { field: 'media', title: 'Media', width: 50, filterable: true },
                        { field: 'budgetAmountFrom', title: 'Budget Amount From', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'budgetAmountTo', title: 'Budget Amount To', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountForLessThan15', title: '<15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor15', title: '15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor30', title: '30', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor60', title: '60', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor90', title: '90', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor120', title: '120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountForGreaterThan120', title: '>120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
                        this.amtFieldsIds = [6, 7, 8, 9, 10, 11, 12, 13, 14];
                        break;
                    case "/residuals/rules/minimums-history":
                        this.backUrl = "/residuals/rules/minimums";
                        this.GridModel = [{ field: 'newContractTypeDescription', title: 'Contract Type', width: 150, filterable: true },
                        { field: 'versionEffectiveDate', title: 'Beginning Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDate', title: 'Ending Date', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'r2MGroupCode', title: 'R2M', width: 100, filterable: true },
                        { field: 'media', title: 'Media', width: 45, filterable: true },
                        { field: 'minimumAmountForLessThan15', title: '<15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor15', title: '15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor30', title: '30', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor60', title: '60', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor90', title: '90', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountFor120', title: '120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'minimumAmountForGreaterThan120', title: '>120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
                        this.amtFieldsIds = [5, 6, 7, 8, 9, 10, 11];
                        break;
                    case "/residuals/rules/minimums-prime-time-base-history":
                        this.backUrl = "/residuals/rules/minimums-prime-time-base";
                        this.GridModel = [{ field: 'newContractTypeDesc', title: 'Contract Type', width: 150, filterable: true },
                        { field: 'versionEffectiveDateFormatted', title: 'Beginning', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDateFormatted', title: 'Ending ', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'media', title: 'Media', width: 60, filterable: true },
                        { field: 'dramaIndicator', title: 'Drama', width: 50, alignment: 'text-center', filterable: true },
                        { field: 'baseAmountLessThan15', title: '<15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmount15', title: '15', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmount30', title: '30', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmount60', title: '60', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmount90', title: '90', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmount120', title: '120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'baseAmountGreaterThan120', title: '>120', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
                        this.amtFieldsIds = [5, 6, 7, 8, 9, 10, 11];
                        break;
                    case "/residuals/rules/minimums-time-and-salary-units-history":
                        this.backUrl = "/residuals/rules/minimums-time-and-salary-units";
                        this.GridModel = [{ field: 'commonCode', title: 'Contract Type', width: 150, filterable: true },
                        { field: 'effectiveDate', title: 'Beginning', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'expirationDate', title: 'Ending ', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'timeUnits', title: 'Time Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
                        { field: 'salaryUnits', title: 'Salary Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
                        { field: 'maxTimeUnits', title: 'Max Time Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
                        { field: 'maxSalaryUnits', title: 'Max Salary Units', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' }];
                        break;
                    case "/residuals/rules/pension-percent-history":
                        this.backUrl = "/residuals/rules/pension";
                        this.GridModel = [{ field: 'mfmDescription', title: 'Made For Market', width: 140, filterable: true },
                        { field: 'r2MGroupDescription', title: 'Release To Market', width: 150, filterable: true },
                        { field: 'showType', title: 'Show Type', width: 70, filterable: true },
                        { field: 'versionEffectiveDate', title: 'Effective Date', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDate', title: 'Expiration Date ', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'airReleaseEffectiveDate', title: 'Release / Air Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'pensionPercent', title: 'Pension %', width: 90, filterable: true, format: '{0:n6}', filter: 'numeric' },
                        { field: 'healthAndWelfarePercent', title: 'H and W %', width: 90, filterable: true, format: '{0:n6}', filter: 'numeric' },
                        { field: 'iacfPercent', title: 'IACF %', width: 90, filterable: true, format: '{0:n6}', filter: 'numeric' },
                        { field: 'totalPercent', title: 'Total %', width: 90, filterable: true, format: '{0:n6}', filter: 'numeric' },
                        { field: 'payrollPensionCode', title: 'Pension Code', width: 90, filterable: true }];
                        break;
                    case "/residuals/rules/pension-ceiling-history":
                        this.backUrl = "/residuals/rules/pension-ceiling";
                        this.GridModel = [{ field: 'mfmDescription', title: 'Made For Market', width: 100, filterable: true },
                        { field: 'pensionGroup', title: 'Pension Group', width: 100, filterable: true },
                        { field: 'showType', title: 'Show Type', width: 100, filterable: true },
                        { field: 'seasonIndicatorYesNo', title: 'Season', width: 50, filterable: true },
                        { field: 'versionEffectiveDate', title: 'Effective Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDate', title: 'Expiration Date ', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'ceilingAmountFor30', title: '30 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor60', title: '60 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor90', title: '90 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor120', title: '120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor150', title: '150 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor180', title: '180 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountForGreaterThan120', title: '>120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' }];
                        this.amtFieldsIds = [6, 7, 8, 9, 10, 11, 12];
                        break;
                    case "/residuals/rules/pension-ceiling-wga-history":
                        this.backUrl = "/residuals/rules/pension-ceiling-wga";
                        this.GridModel = [{ field: 'contractTypeDescription', title: 'Contract Type', width: 100, filterable: true },
                        { field: 'pensionGroup', title: 'Pension Group', width: 100, filterable: true },
                        { field: 'versionEffectiveDate', title: 'Effective Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'versionExpirationDate', title: 'Expiration Date ', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'ceilingAmountFor30', title: '30 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor60', title: '60 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor90', title: '90 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor120', title: '120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor150', title: '150 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountFor180', title: '180 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
                        { field: 'ceilingAmountForGreaterThan120', title: '>120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' }];
                        this.amtFieldsIds = [4, 5, 6, 7, 8, 9, 10];
                        break;
                    case "/residuals/rules/minimums-allocation-by-job-category-unit-history":
                        this.backUrl = "/residuals/rules/minimums-allocation-by-job-category-unit";
                        this.GridModel = [{ field: 'newContractTypeDescription', title: 'Job Category', width: 150, filterable: true },
                        { field: 'effectiveDate', title: 'Beginning Date ', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'expirationDate', title: 'Ending Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'units', title: 'Units', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'unitsPercentage', title: 'Percent', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
                        this.amtFieldsIds = [3, 4];
                        break;
                    case "/residuals/rules/minimums-allocation-by-job-category-percent-history":
                        this.backUrl = "/residuals/rules/minimums-allocation-by-job-category-percent";
                        this.GridModel = [{ field: 'newContractTypeDescription', title: 'Job Category', width: 150, filterable: true },
                        { field: 'effectiveDate', title: 'Beginning Date ', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'expirationDate', title: 'Ending Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
                        { field: 'units', title: 'Units', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
                        { field: 'unitsPercentage', title: 'Percent', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
                        this.amtFieldsIds = [3, 4];
                        break;
                    default: break;
                }
                this.getGridData({ mode: "History", gridIndicator: "History", ContractVersionId: JSON.parse(localStorage.getItem("selectedGuild")).contractVersionId, GuildStakeholderRoleId: JSON.parse(localStorage.getItem("selectedGuild")).guildStkRoleId });
            }
        }
        else
            this.isLoading = false;
    }

    private getInitialCompensationHistory() {
        this.isLoading = true;
        this.dynamicGridColumns = [];
        this.fixedGridColumns = [];
        this.service.SearchData({ contractVersionId: JSON.parse(localStorage.getItem("selectedGuild")).contractVersionId, gridIndicator: "History", mode: "History" }, this.controllerName).subscribe(results => {
            if (results.json().message.status) {
                let gridResult = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
                gridResult.message = results.json().message;
                gridResult.entityList = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
                Object.keys(results.json().entityList[0].formatDynamicData[1][0]).forEach(item => this.fixedGridColumns.push(item));
                results.json().entityList[0].formatDynamicData[0].forEach(item => { this.dynamicGridColumns.push(item.product_length_desc) });
                gridResult.entityList.forEach((d) => {
                    d.alT15MIN = d.alT15MIN == null ? 0.00 : d.alT15MIN;
                    d.a15MIN = d.a15MIN == null ? 0.00 : d.a15MIN;
                    d.a30MIN = d.a30MIN == null ? 0.00 : d.a30MIN;
                    d.a60MIN = d.a60MIN == null ? 0.00 : d.a60MIN;
                    d.a90MIN = d.a90MIN == null ? 0.00 : d.a90MIN;
                    d.a120MIN = d.a120MIN == null ? 0.00 : d.a120MIN;
                    d.a180MIN = d.a180MIN == null ? 0.00 : d.a180MIN;
                    d.agT120MIN = d.agT120MIN == null ? 0.00 : d.agT120MIN;
                    d.a150MIN = d.a150MIN == null ? 0.00 : d.a150MIN;
                    d.aall = d.aall == null ? 0.00 : d.aall;
                    d.amulti = d.amulti == null ? 0.00 : d.amulti;
                    d.a0MIN = d.a0MIN == null ? 0.00 : d.a0MIN;
                });
                this.bindGrid(gridResult);
            }
            else
                this.bindGrid(results);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = this.backUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public preLoadGridData() {
       if (this.currenturl == "/residuals/rules/minimums-initial-compensation-history") {
            this.GridModel = [];
            this.amtFieldsIds = [];
            this.GridModel.push({ field: this.fixedGridColumns[1], title: "Made For Market", width: 160, filterable: true });
            this.GridModel.push({ field: this.fixedGridColumns[4], title: "Begin Date", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" });
            this.GridModel.push({ field: this.fixedGridColumns[5], title: "End Date", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" });
            this.GridModel.push({ field: this.fixedGridColumns[6], title: "Media", width: 60, filterable: true });
            if (this.dynamicGridColumns.length > 0)
                this.dynamicGridColumns.forEach((item, index) => { this.GridModel.push({ field: this.fixedGridColumns[index + 8], title: this.dynamicGridColumns[index], width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }); this.amtFieldsIds.push(index + 5) });
            this.GridResult = this.GridResult.map((i, index) => {
                i.myIndex = index;
                i[this.fixedGridColumns[4]] = i[this.fixedGridColumns[4]] ? new Date(this.datePipe.transform(i[this.fixedGridColumns[4]], Formats.DateFormat)) : i[this.fixedGridColumns[4]];
                i[this.fixedGridColumns[5]] = i[this.fixedGridColumns[5]] ? new Date(this.datePipe.transform(i[this.fixedGridColumns[5]], Formats.DateFormat)) : i[this.fixedGridColumns[5]];              
                return i;
            });
        }
        else if (this.currenturl == "/residuals/rules/minimums-initial-compensation-by-job-category-history") {
            this.GridModel = [];
            this.amtFieldsIds = [];
            this.GridModel.push({ field: this.fixedGridColumns[2], title: "Contract Type", width: 130, filterable: true });
            this.GridModel.push({ field: this.fixedGridColumns[3], title: "Made For Market", width: 130, filterable: true });
            this.GridModel.push({ field: this.fixedGridColumns[6], title: "Begin Date", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" });
            this.GridModel.push({ field: this.fixedGridColumns[7], title: "End Date", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" });           
            this.GridModel.push({ field: this.fixedGridColumns[8], title: "Media", width: 60, filterable: true });
            if (this.dynamicGridColumns.length > 0)
                this.dynamicGridColumns.forEach((item, index) => { this.GridModel.push({ field: this.fixedGridColumns[index + 10], title: this.dynamicGridColumns[index], width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }); this.amtFieldsIds.push(index + 6) });
            this.GridResult = this.GridResult.map((i, index) => {
                i.myIndex = index;
                i[this.fixedGridColumns[6]] = i[this.fixedGridColumns[6]] ? new Date(this.datePipe.transform(i[this.fixedGridColumns[6]], Formats.DateFormat)) : i[this.fixedGridColumns[6]];
                i[this.fixedGridColumns[7]] = i[this.fixedGridColumns[7]] ? new Date(this.datePipe.transform(i[this.fixedGridColumns[7]], Formats.DateFormat)) : i[this.fixedGridColumns[7]];               
                return i;
            });
        }
        else if (this.currenturl == "/residuals/rules/minimums-by-made-for-market-history" || this.currenturl == "/residuals/rules/minimums-history" || this.currenturl == "/residuals/rules/pension-ceiling-history" || this.currenturl == "/residuals/rules/pension-ceiling-wga-history") {
            this.GridResult.forEach((d) => {
                d.versionEffectiveDate = d.versionEffectiveDate ? new Date(this.datePipe.transform(d.versionEffectiveDate, Formats.DateFormat)) : d.versionEffectiveDate;
                d.versionExpirationDate = d.versionExpirationDate ? new Date(this.datePipe.transform(d.versionExpirationDate, Formats.DateFormat)) : d.versionExpirationDate;
            });
        }
        else if (this.currenturl == "/residuals/rules/pension-percent-history") {
            this.GridResult.forEach((d) => {
                d.versionEffectiveDate = d.versionEffectiveDate ? new Date(this.datePipe.transform(d.versionEffectiveDate, Formats.DateFormat)) : d.versionEffectiveDate;
                d.versionExpirationDate = d.versionExpirationDate ? new Date(this.datePipe.transform(d.versionExpirationDate, Formats.DateFormat)) : d.versionExpirationDate;
                d.airReleaseEffectiveDate = d.airReleaseEffectiveDate ? new Date(this.datePipe.transform(d.airReleaseEffectiveDate, Formats.DateFormat)) : d.airReleaseEffectiveDate;
            });
        }
        else if (this.currenturl == "/residuals/rules/minimums-time-and-salary-units-history") {
            this.GridResult.forEach((d) => {
                d.effectiveDate = d.effectiveDate ? new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat)) : d.effectiveDate;
                d.expirationDate = d.expirationDate ? new Date(this.datePipe.transform(d.expirationDate, Formats.DateFormat)) : d.expirationDate;
            });
        }
        else if (this.currenturl == "/residuals/rules/minimums-prime-time-base-history") {
            this.GridResult.forEach((d) => {
                d.versionEffectiveDateFormatted = d.versionEffectiveDateFormatted ? new Date(this.datePipe.transform(d.versionEffectiveDateFormatted, Formats.DateFormat)) : d.versionEffectiveDateFormatted;
                d.versionExpirationDateFormatted = d.versionExpirationDateFormatted ? new Date(this.datePipe.transform(d.versionExpirationDateFormatted, Formats.DateFormat)) : d.versionExpirationDateFormatted;
                d.dramaIndicator = d.dramaIndicator == 1 ? 'Y' : 'N';
            });
        }
        else if (this.currenturl == "/residuals/rules/minimums-allocation-by-job-category-unit-history" || this.currenturl == "/residuals/rules/minimums-allocation-by-job-category-percent-history") {
            this.GridResult.forEach((d) => {
                d.effectiveDate = d.effectiveDate ? new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat)) : d.effectiveDate;
                d.expirationDate = d.expirationDate ? new Date(this.datePipe.transform(d.expirationDate, Formats.DateFormat)) : d.expirationDate;
                d.units = d.units == null ? 0.00 : d.units;
                d.unitsPercentage = d.unitsPercentage == null ? 0.00 : d.unitsPercentage;
            });
        }
    }
}