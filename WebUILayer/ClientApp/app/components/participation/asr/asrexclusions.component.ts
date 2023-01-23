import { Component, ViewContainerRef, Router, ViewChild, NgZone, Renderer2 } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ActionFlags, ToasterType, ApiActionName, UserMessages, Formats } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'asr-exclusions',
    templateUrl: './asrexclusions.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ASRExclusionsComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;

    public customGridResult: any[] = [];
    public customGridData: GridDataResult;
    public customGridState: State = { skip: this.state.skip, take: this.state.take };

    public groupParticipant: any[];
    public mySelection: any[] = [];

    constructor(public _router: Router
        , public aservice: AuthenticationService
        , public _message: DialogService
        , public toastr: ToastsManager
        , public vcr: ViewContainerRef
        , public toastrOptions: ToastOptions
        , public service: ParisDBService
        , private globalSettings: GlobalSettings
        , private zone: NgZone
        , private autoservice: AutocompleteService
        , public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.entity = new Entity();

        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.selectable.mode = 'multiple';
        this.customGridConfig.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setSearchModel();
        this.fillAutoComplete();
        this.isLoading = false;
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
            this.customGridConfig.height = this.setGridViewHeight(-10);
        });
    }

    private setSearchModel() { }

    private fillAutoComplete() { }

    public onFilterContractGroup(value) {
        this.autoDataSource.contractGroupList = [];

        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();

            if (this.searchModel.flaggedForASR) {
                this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetASRContractGroupList).subscribe(result => {
                    this.autoDataSource.contractGroupList = result.json();
                }, errData => {
                    this.isLoading = false;
                });
            }

            if (!this.searchModel.flaggedForASR) {
                this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                    this.autoDataSource.contractGroupList = result.json();
                }, errData => {
                    this.isLoading = false;
                });
            }
        }
    }

    public onChangeContractGroup(value) {
        this.searchModel.groupId = value ? value : null;
        this.searchModel.contractGroupName = this.getItemData(this.autoDataSource.contractGroupList, value, null);
    }

    public onPeriodStartDateFilterClear() {
        this.searchModel.periodStartDate = null;
        this.searchModel.periodStartDateFormatted = null;

        if (this.searchModel.periodStartDate || this.searchModel.periodEndDate) {
            this.searchModel.flaggedForASR = true;
        }
        else {
            this.searchModel.flaggedForASR = false;
        }
    }

    public onPeriodStartDateFilterChange(value) {
        this.searchModel.periodStartDate = value;
        this.searchModel.periodStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;

        this.searchModel.flaggedForASR = true;
    }

    public onPeriodEndDateFilterClear() {
        this.searchModel.periodEndDate = null;
        this.searchModel.periodEndDateFormatted = null;

        if (this.searchModel.periodStartDate || this.searchModel.periodEndDate) {
            this.searchModel.flaggedForASR = true;
        }
        else {
            this.searchModel.flaggedForASR = false;
        }
    }

    public onPeriodEndDateFilterChange(value) {
        this.searchModel.periodEndDate = value;
        this.searchModel.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;

        this.searchModel.flaggedForASR = true;
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.getGridData(this.searchModel);
        }
    }

    private validateSearch() {
        /*
        if (this.searchModel.flaggedForASR) {
            if (this.searchModel.groupId || this.searchModel.periodStartDate || this.searchModel.periodEndDate) {
                if (this.searchModel.periodStartDate && this.searchModel.periodEndDate) {
                    if (this.searchModel.periodStartDate >= this.searchModel.periodEndDate) {
                        this.showMessage("Period Start Date can not be greater than Period End Date when Flagged for ASR is checked.").subscribe(result => {
                            this.setFocusAfterValidation("filterPeriodEndDate");
                        });

                        return false;
                    }
                }

                return true;
            }
            else {
                this.showMessage("Contract Group or Period Start Date or Period End Date is required when Flagged for ASR is checked.").subscribe(result => {
                    this.setFocusAfterValidation("contractgroup");
                });

                return false;
            }
        }
        else {
            if (this.searchModel.groupId) {
                return true;
            }
            else {
                this.showMessage("Contract Group is required when Flagged for ASR is not checked.").subscribe(result => {
                    this.setFocusAfterValidation("contractgroup");
                });
                return false;
            }
        }
        */

        if (this.searchModel.periodStartDate && this.searchModel.periodEndDate) {
            if (this.searchModel.periodStartDate >= this.searchModel.periodEndDate) {
                this.showMessage("Period Start Date can not be greater than Period End Date when Flagged for ASR is checked.").subscribe(result => {
                    this.setFocusAfterValidation("filterPeriodEndDate");
                });

                return false;
            }
        }

        return true;
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        localStorage.removeItem("");
    }

    private onClickAdd() {
        this.customGridResult = [];
        this.mySelection = [];
        this.customGridData = this.loadDataCustom(this.customGridResult);

        this.resetContainers();
        this.onClickAddRecord();
    }

    private resetContainers() {
        this.entity = new Entity();
        this.entity.participantEntity = new ParticipantEntity();
        this.searchModel = new SearchModel();
    }

    public postonSelectGridRow(e) {
        this.isLoading = true;
        this.customGridResult = [];
        this.mySelection = [];

        forkJoin([
            this.autoservice.GetListItemData({ itemData: e.dataItem.groupId }, ApiActionName.GetASRContractGroupParticipantList),
            this.service.SearchDataForDetail({ exclusionId: e.dataItem.exclusionId, groupId: e.dataItem.groupId }, this.controllerName)
        ]).subscribe(results => {
            if (results[0].json()) {
                let participantMasterData = results[0].json();

                participantMasterData.forEach((participant) => {
                    let partObj1 = new ParticipantEntity();

                    partObj1.participantIncludedIndicator = false;
                    partObj1.exclusionId = null;
                    partObj1.participantExclusionId = null;
                    partObj1.participantId = participant.itemValue;
                    partObj1.participantName = participant.itemData;


                    this.customGridResult.push(partObj1);
                });

                //console.log('this.customGridResult');
                //console.log(this.customGridResult);

                this.customGridData = this.loadDataCustom(this.customGridResult);

                if (results[1].json().message.status) {
                    this.entity = results[1].json().entity;
                    let participantEntityList = this.entity.participantEntity;

                    participantEntityList.forEach((participant) => {
                        var excludedParticipant = this.customGridResult.find(p => p.participantId === participant.participantId);

                        if (excludedParticipant) {
                            participant.participantIncludedIndicator = true;

                            excludedParticipant.participantIncludedIndicator = true;
                            excludedParticipant.exclusionId = participant.exclusionId;
                            excludedParticipant.participantExclusionId = participant.participantExclusionId;

                            this.mySelection.push(excludedParticipant);
                        }
                    });

                    //console.log('this.mySelection');
                    //console.log(this.mySelection);
                }
                else {
                    this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                }


                if (e.dataItem.exclusionId == null) {
                    this.setButtonPanelAccess(!this.actualButtonPanelMatrix.AllowAdd, true, true);
                }
                else {
                    this.setButtonPanelAccess(!this.actualButtonPanelMatrix.AllowAdd, !this.actualButtonPanelMatrix.AllowEdit, !this.actualButtonPanelMatrix.AllowDelete);
                }

                this.entity.periodStartDate = this.ConvertToDateFormat(this.entity.periodStartDate);
                this.entity.periodEndDate = this.ConvertToDateFormat(this.entity.periodEndDate);

                this.isLoading = false;
            }
        }, errData => {
            this.isLoading = false
        });
    }

    public onMultiSelectParticipant(selectedItems) {
        this.mySelection = selectedItems;
    }

    public resetFilterParticipant(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    public dataStateChangeParticipant(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
        this.groupParticipant = this.customGridState.group;
    }

    public onFilterContractGroupCRUD(value) {
        if (value.trim().length >= 2) {
            this.autoservice.GetListItemData({ itemData: value.trim() }, ApiActionName.GetASRContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupListCRUD = result.json();
            }, errData => {
                this.isLoading = false;
            });
        }
    }

    public onChangeContractGroupCRUD(value) {
        this.entity.groupId = value ? value : null;
        this.entity.contractGroupDesc = this.getItemData(this.autoDataSource.contractGroupListCRUD, value, null);

        this.loadParticipantsOnAdd(this.entity.groupId);
    }

    public loadParticipantsOnAdd(groupId: number) {
        this.isLoading = true;
        this.customGridResult = [];
        this.mySelection = [];

        this.autoservice.GetListItemData({ itemData: groupId }, ApiActionName.GetASRContractGroupParticipantList).subscribe(result => {
            if (result.json()) {
                let participantMasterData = result.json();

                participantMasterData.forEach((participant) => {
                    let partObj1 = new ParticipantEntity();

                    partObj1.participantIncludedIndicator = false;
                    partObj1.exclusionId = null;
                    partObj1.participantExclusionId = null;
                    partObj1.participantId = participant.itemValue;
                    partObj1.participantName = participant.itemData;

                    this.customGridResult.push(partObj1);
                });

                this.customGridData = this.loadDataCustom(this.customGridResult);

                //console.log(this.customGridResult);
                //console.log(this.customGridData);

                this.isLoading = false;
            }
        }, errData => {
            this.isLoading = false
        });
    }

    private onClickUpdate() {
        this.onClickUpdateRecord();
    }

    public postclickUpdateRecord() {
        this.autoDataSource.contractGroupListCRUD = [];

        this.autoservice.GetListItemData({ itemData: this.entity.contractGroupDesc }, ApiActionName.GetASRContractGroupList).subscribe(result => {
            this.autoDataSource.contractGroupListCRUD = result.json();
        }, errData => {
            this.isLoading = false;
        });
    }

    public validateExclusions() {
        if (!this.entity.groupId || !this.entity.periodStartDate || !this.entity.periodEndDate || !this.entity.comments) {
            return false;
        }

        return true;
    }

    onClickSave() {
        if (this.entity.periodStartDate && this.entity.periodEndDate) {
            if (this.entity.periodStartDate >= this.entity.periodEndDate) {
                this.showMessage("Period Start Date can not be greater than Period End Date.").subscribe(result => {
                    this.setFocusAfterValidation("periodStartDate");
                });

                return false;
            }
        }

        if (this.mySelection == null || this.mySelection.length == 0) {
            this.showMessage("Please select at least one participant.");
            return false;
        }

        this.entity.participantEntity = this.mySelection;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.searchModel);
    }

    public postInsertUpdateFailGrid() {
        this.getGridData(this.searchModel);
    }

    private onClickDelete() {
        this.onClickDeleteRecord("Are you sure you want to delete the selected record(s)?");
    }

    public postonDeleteGridRow() {
        this.getGridData(this.searchModel);
    }

    public onPeriodStartDateClear() {
        this.entity.periodStartDate = null;
        this.entity.periodStartDateFormatted = null;
    }

    public onPeriodStartDateChange(value) {
        this.entity.periodStartDate = value;
        this.entity.periodStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onPeriodEndDateClear() {
        this.entity.periodEndDate = null;
        this.entity.periodEndDateFormatted = null;
    }

    public onPeriodEndDateChange(value) {
        this.entity.periodEndDate = value;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public closeChild() {
        this.customGridResult = [];
        this.mySelection = [];

        this.close();

        if (this.selectedRow) {
            this.onSelectGridRow(this.selectedRow);
        }
    }

    GridModel = [
        { field: 'exclusionId', title: 'exclusionId', width: 10, filterable: false, hidden: true },
        { field: 'groupId', title: 'groupId', width: 10, filterable: false, hidden: true },
        { field: 'flaggedForASR', title: 'Flagged For ASR', width: 100, filterable: true },
        { field: 'contractGroup', title: 'Contract Group', width: 100, filterable: true },
        { field: 'contractGroupDesc', title: 'Contract Group Desc', width: 200, filterable: true },
        { field: 'periodStartDate', title: 'Exclude From', width: 100, filterable: true },
        { field: 'periodEndDate', title: 'Exclude To', width: 100, filterable: true },
        { field: 'comments', title: 'Comments', width: 250, filterable: true },
    ]

    GridModelParticipant = [
        { field: 'exclusionId', title: 'exclusionId', width: 10, filterable: false, hidden: true },
        { field: 'participantExclusionId', title: 'participantExclusionId', width: 10, filterable: false, hidden: true },
        { field: 'participantId', title: 'participantId', width: 10, filterable: false, hidden: true },
        { field: 'participantName', title: 'Participant', width: 100, filterable: true },
    ]

    GridModelParticipantViewMode = [
        { field: 'participantIncludedIndicator', title: 'Flagged For ASR', width: 100, filterable: false, template: '<input type="checkbox" [checked] = "dataItem.participantIncludedIndicator" />' },
        { field: 'exclusionId', title: 'exclusionId', width: 10, filterable: false, hidden: true },
        { field: 'participantExclusionId', title: 'participantExclusionId', width: 10, filterable: true, hidden: true },
        { field: 'participantId', title: 'participantId', width: 10, filterable: false, hidden: true },
        { field: 'participantName', title: 'Participant', width: 125, filterable: true },
    ]
}

class SearchModel {
    flaggedForASR: boolean = true;
    groupId: number = null;
    contractGroupName: string = null;
    periodStartDate: Date = null;
    periodStartDateFormatted: string = null;
    periodEndDate: Date = null;
    periodEndDateFormatted: string = null;
}

class Entity {
    exclusionId: number;
    groupId: number;
    contractGroup: string;
    contractGroupDesc: string;
    periodStartDate: Date;
    periodStartDateFormatted: string;
    periodEndDate: Date;
    periodEndDateFormatted: string;
    comments: string;
    participantEntity: ParticipantEntity[];
}

class ParticipantEntity {
    participantIncludedIndicator: boolean;
    exclusionId: number;
    participantExclusionId: number;
    participantId: number;
    participantName: string;
}

class AutoDataSource {
    contractGroupList: Array<ItemData> = [];
    contractGroupListCRUD: Array<ItemData> = [];
}



