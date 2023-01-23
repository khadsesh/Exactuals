import { Component, ViewContainerRef, Router, ViewChild, NgZone, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService, RowClassArgs, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { BaseComponent, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, AppsettingsModel, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MenuItems } from "../../common/contextmenu.component";
import { ElementRef, Renderer2 } from '@angular/core';

@Component({
    selector: 'routequeueapprovalstmt',
    templateUrl: './routequeueapprovalstmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueApprovalStmtComponent extends BaseComponent {
    periodEndingList: Array<ItemDataWithSort> = [];
    selectedContractGroup: any = [];
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    private withFCA: string = "N";
    @Input('selectedContractRow') selectedContractRow;
    @Output('close') cancel = new EventEmitter<any>();
    @ViewChild('topResultCtrlFlyof') topResultCtrlFlyofElementView: ElementRef;
    public amtFieldsIds = [2, 3];
    public customAmtFieldsIds = [8, 9];
    //public historicPymtCheckEntity: any = {};
    public historicPymtCheckEntity: HistoricPymtCheckEntity;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        this.controllerName = "RouteQueueApprovalStmt";
        this.customGridConfig = this.cloneGridConfig();
        this.config.rowCallback = this.changeStmtGridRowColor;
        this.selectedContractGroup.participantName = "-- No Participants --";
        this.historicPymtCheckEntity = new HistoricPymtCheckEntity();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);

        if (this.selectedContractRow.periodEndDate == null) {
            this.withFCA = "Y"
            this.fillAutoComplete();
        }
        else {
            this.searchModel.dayId = this.convertDateToYYYYMMDDFormat(this.selectedContractRow.periodEndDate);
            this.selectedContractRow.periodEndFormatted = this.ConvertToStringDateFormatFullLength(this.selectedContractRow.periodEndDate);

            this.service.GetData(({ "contractId": this.selectedContractRow.contractId, "cgFlag": "C" }), "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                this.selectedContractGroup = result.json().entity;
                this.fillGrid();
                this.resizeFlyOffSearch(50);
            }, errData => { this.isLoading = false });
        }
    }

    onWindowResize(e) {
        this.resizeFlyOffSearch(50);
    }

    ngAfterViewInit() {
        this.zone.runOutsideAngular(() => {
            this.resizeFlyOffSearch(50);
        });
    }

    public resizeFlyOffSearch(extraPadd) {
        if (this.topResultCtrlFlyofElementView != undefined) {
            const prntH = this.renderer.parentNode(this.topResultCtrlFlyofElementView.nativeElement);

            setTimeout(() => {
                this.config.height = (prntH.offsetHeight - (this.topResultCtrlFlyofElementView.nativeElement.offsetHeight + extraPadd) - 120) / 2;
                this.customGridConfig.height = this.config.height;
            }, 100);
        }
    }

    private fillAutoComplete() {
        this.isLoading = true;

        if (!this.searchModel.dayId) {
            forkJoin([
                this.service.GetData(({ "contractId": this.selectedContractRow.contractId, "cgFlag": "C" }), "SharedServices", "GetCotractGroupHeader"),
                this.autoservice.GetListItemData({ itemValue: this.selectedContractRow.contractId }, ApiActionName.GetRouteQueueStmtPeriodList)
            ]).subscribe(results => {
                this.selectedContractGroup = results[0].json().entity;
                this.resizeFlyOffSearch(50);
                this.periodEndingList = results[1].json();

                if (this.periodEndingList.length > 0) {
                    let itm = this.periodEndingList.find(i => i.sort == 1);

                    if (itm) {
                        this.searchModel.dayId = itm.itemValue;
                        this.searchModel.periodEndingData = itm.itemData;
                        this.fillGrid();
                    }
                    else
                        this.isLoading = false;
                }
            }, errData => { this.isLoading = false });
        }
        else {
            forkJoin([
                this.service.GetData(({ "contractId": this.selectedContractRow.contractId, "cgFlag": "C" }), "SharedServices", "GetCotractGroupHeader"),
                this.service.SearchData({ contractId: this.selectedContractRow.contractId, dayId: this.searchModel.dayId, CallMode: 'D' }, this.controllerName)
            ]).subscribe(results => {
                this.selectedContractGroup = results[0].json().entity;

                if (results[1].json().message.status) {
                    this.GridResult = results[1].json().entityList;
                    this.loadData();
                }
                else {
                    this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                    this.gridData = { data: this.entity, total: 0 };
                }

                this.customGridData = { data: this.entity, total: 0 };

                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    private fillGrid() {
        this.isLoading = true;

        this.service.SearchData({ contractId: this.selectedContractRow.contractId, dayId: this.searchModel.dayId, CallMode: 'D' }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();

                if (this.withFCA != "Y") {
                    forkJoin([
                        this.service.SearchData({ contractId: this.selectedContractRow.contractId, dayId: this.searchModel.dayId, CallMode: 'H' }, this.controllerName),
                        this.service.SearchDataForDetail({ "contractId": this.selectedContractRow.contractId, "dayId": this.searchModel.dayId }, 'RouteQueueHistoricPymtCheck')
                    ]).subscribe(results => {
                        if (results[0].json().message.status) {
                            this.customGridResult = results[0].json().entityList;
                            this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };

                            if ((this.customGridResult[0].itdPartcipationAmount && this.customGridResult[0].itdUltimateAmount)
                                && (this.customGridResult[0].itdPartcipationAmount != 0 && this.customGridResult[0].itdUltimateAmount != 0)
                                && (this.customGridResult[0].itdPartcipationAmount > this.customGridResult[0].itdUltimateAmount)) {
                                this.showMessage("ITD Participation Amount of $" + this.customGridResult[0].itdPartcipationAmount + " exceeds Ultimate amount of $" + this.customGridResult[0].itdUltimateAmount);
                            }
                        }
                        else {
                            this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                            this.customGridData = { data: this.entity, total: 0 };
                        }

                        if (results[1].json().message.status) {
                            this.historicPymtCheckEntity = results[1].json().entity;
                            //console.log(this.historicPymtCheckEntity);
                        }
                        else {
                            this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                        }

                        this.isLoading = false;

                    }, errData => { this.isLoading = false; });
                }
                else {
                    this.isLoading = false;
                    this.customGridData = { data: this.entity, total: 0 };
                }
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.gridData = { data: this.entity, total: 0 };
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onPeriodEndingChange(value) {
        this.searchModel.dayId = value ? value : null;
        this.searchModel.periodEndingData = this.getItemData(this.periodEndingList, value, null);
        this.fillGrid()
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private changeStmtGridRowColor(context: RowClassArgs) {
        let cssClass = "";
        if (context.dataItem.boldIndicator == true)
            cssClass = "font-bold";
        if (context.dataItem.colorIndicator == "R")
            cssClass = cssClass + " red";
        return cssClass;
    }

    private ondblClickrow(e) {
        if (e.dataItem.excelFile) {
            if (e.dataItem.newFileFormat == 1)
                this.downLoadFile(e.dataItem.excelFile + "_a.xlsx", "PARStmtRepPath");
            else
                this.downLoadFile(e.dataItem.excelFile + ".xls", "PARStmtRepPath");
        }
        else
            this.showMessage("Excel Report not created yet");
    }

    private onClickButtonAction(mode) {
        switch (mode) {
            case "View":
                if (!this.selectedRow)
                    this.showMessage("Please select a statement");
                else
                    this.ondblClickrow(this.selectedRow);
                break;
            case " Report":
                break;
            case "Cancel":
                this.cancel.emit();
                break;
            default: break;
        }
    }

    CustomGridModel = [
        { field: 'contractPayableAmount', title: 'Amount', width: 80, filterable: true },
        { field: 'firstBreakIndicator', title: '1st Break', width: 80, filterable: true },
        { field: 'firstPaymentIndicator', title: '1st Pay', width: 80, filterable: true },
        { field: 'firstStatementIndicator', title: '1st Time', width: 150, filterable: true },
        { field: 'firstConversionIndicator', title: '1st Conv', width: 150, filterable: true },
        { field: 'priorityIndicator', title: 'Priority', width: 80, filterable: true },
        { field: 'litigationIndicator', title: 'Litigation', width: 100, filterable: true },
        { field: 'auditIndicator', title: 'Audit', width: 100, filterable: true },
        { field: 'itdPartcipationAmount', title: 'ITD Amount', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right', media: 'md' },
        { field: 'itdUltimateAmount', title: 'Ultimate', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right', media: 'md' }
    ];

    GridModel = [
        { field: 'stmtDesc', title: 'Statement', width: 150, filterable: true },
        { field: 'netGrossIndicatorValue', title: 'Net / Gross', width: 180 },
        { field: 'itdAmount', title: 'ITD Amount', width: 150, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right', media: 'md', },
        { field: 'ultimate', title: 'Ultimate', width: 150, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right', media: 'md', }
    ]
}

class Entity {
}

class SearchModel {
    dayId: number;
}

class HistoricPymtCheckEntity {
    groupId: number;
    contractId: number;
    dayId: number;
    currentActiveFrequency: number;
    sumOfTotalPaymentsInHistory: number;
    numberOfMonthsInHistory: number;
    equivalentMonthlyPayment: number;
    monthsSinceLastPayment: number;
    cycleAverage: number;
    tolerancePct: number;
    percentageTolerance: number;
    percentageToleranceDollarAmount: number;
    currentPayment: number;
    percentageTolerancePassOrFail: string;
    minimumPaymentFailOverrideAmount: number;
    minimumPaymentFailOverridePassOrFail: string;
    highestPaymentInHistory: number;
    highestPaymentPeriodEnd: number;
    paymentLessThanHighestPaymentPassOrFail: string;
    participantHistoricPaymentCheck: number;
}

