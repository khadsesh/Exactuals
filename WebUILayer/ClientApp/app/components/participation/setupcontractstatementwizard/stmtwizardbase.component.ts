import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ToasterType } from "../../common/constants";
import { Injectable } from "@angular/core";

@Injectable()
export abstract class StatementWizardBase extends BaseComponent {
    public stmtWizardDetails: StmtWizardDetails;
    public wizardTVStmts: any[];
    public obligationTypeData: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.stmtWizardDetails = new StmtWizardDetails();
        this.wizardTVStmts = null;
        this.obligationTypeData = new Array<ItemData>();
    }

    public getStmtWizardLocalStorage() {
        this.stmtWizardDetails = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
    }

    public onCancelClick(wizardId, contractId, globalSettings: GlobalSettings, zone) {
        this.isLoading = true;
        this.service.PostData({ wizardType: this.stmtWizardDetails.wizardType, deleteAllIndicator: 1, wizardId: wizardId, contractId: contractId }, "StmtWizardAssignTemplates", "UpdateStmtWizard").subscribe(result => {
            this.isLoading = false;
            this.message = result.json().message;
            if (this.message.status) {
                globalSettings.currentScreen.routelink = "/participation/setup-contract";
                this.navigateToParentChildPage(globalSettings, zone);
                localStorage.removeItem("setupContractStmtWizard");
                this.stmtWizardDetails = null;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        },
            error => {
                this.isLoading = false;
            }
        );
        this.isLoading = false;
    }

    public onBackClick(url, globalSettings: GlobalSettings, zone) {
        globalSettings.currentScreen.routelink = url;
        this.navigateToParentChildPage(globalSettings, zone);
    }

    public onNextClick(url, globalSettings: GlobalSettings, zone) {
        globalSettings.currentScreen.routelink = url;
        this.navigateToParentChildPage(globalSettings, zone);
    }

    public getTVWizardId() {
        this.isLoading = true;
        this.service.GetData({ wizardId: this.stmtWizardDetails.wizardId }, "StmtWizardGrossStmtTerms", "GetStmtWizardTVStmts").subscribe(result => {
            if (result.json().message.status) {
                this.wizardTVStmts = result.json().entityList;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardTVStmtId) {
                    this.stmtWizardDetails.wizardTVStmtId = result.json().entityList[0].wizardTVStmtId;
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardTVStmtId": this.stmtWizardDetails.wizardTVStmtId, "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorage.breakEvenNetFixedTemplateId, "breakevenRollingId": localStorage.breakEvenNetRollingTemplateId, "grossTemplateId": localStorage.grossTemplateId, "netTemplateId": localStorage.netTemplateId }));
                    this.getStmtWizardLocalStorage();
                }
                this.setObligationTypeData();
                this.postWizardTVStmt();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    public postWizardTVStmt() { }

    public setObligationTypeData() {
        this.wizardTVStmts.forEach((d) => {
            if (d.sameAsStmtId == null) {
                if (d.wizardTVStmtId == this.stmtWizardDetails.wizardTVStmtId) {
                    this.stmtWizardDetails.selectedObligation = d.stmtDescription;
                    this.entity.wizardTVStmtId = d.wizardTVStmtId;
                }
                this.obligationTypeData.push({ itemData: d.stmtDescription, itemValue: d.wizardTVStmtId });
            }
        });
    }

    public onObligationChange(value) {
        this.entity.selectedObligation = this.getItemData(this.obligationTypeData, value, null);
        this.entity.wizardTVStmtId = this.stmtWizardDetails.wizardTVStmtId = value;
        this.getGridData(this.entity);
    }

    public setEntity() {
        if (this.stmtWizardDetails) {
            this.entity.ctype = this.stmtWizardDetails.ctype;
            this.entity.contractId = this.stmtWizardDetails.contractId;
            this.entity.wizardId = this.stmtWizardDetails.wizardId;
            this.entity.load = this.stmtWizardDetails.load;
            this.entity.breakevenFixedId = this.stmtWizardDetails.breakevenFixedId;
            this.entity.breakevenRollingId = this.stmtWizardDetails.breakevenRollingId;
            this.entity.statementId = this.stmtWizardDetails.grossTemplateId ? this.stmtWizardDetails.grossTemplateId : this.stmtWizardDetails.netTemplateId;
            if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven)
                this.entity.breakevenContractIndicator = "Y";
            else
                this.entity.breakevenContractIndicator = "N";
            this.entity.wizardType = this.stmtWizardDetails.wizardType;
            if (this.entity.wizardType == "TV") {
                this.entity.wizardTVStmtId = this.stmtWizardDetails.wizardTVStmtId;
                this.entity.selectedObligation = this.stmtWizardDetails.selectedObligation;
            }
        }
    }

    public getMultiStateProgressBarList(type, activeIndex) {
        switch (type) {
            case "GROSS":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                    { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 3 },
                    { "tooltipName": "Participant Share List", "isActive": false, "index": 4 },
                    { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 5 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 6 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "NET":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Net Statement Terms", "isActive": false, "index": 2 },
                    { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 3 },
                    { "tooltipName": "Participant Share List", "isActive": false, "index": 4 },
                    { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 5 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 6 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "BONUS":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 2 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 3 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }

            case "BREAKEVENFixedOrRolling":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                    { "tooltipName": "Net Statement Terms", "isActive": false, "index": 3 },
                    { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 4 },
                    { "tooltipName": "Contract Statement List", "isActive": false, "index": 5 },
                    { "tooltipName": "Participant Share List", "isActive": false, "index": 6 },
                    { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 7 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 8 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }

            case "BREAKEVENFixedAndRolling":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                    { "tooltipName": "Net Statement Terms", "isActive": false, "index": 3 },
                    { "tooltipName": "Net Statement Terms", "isActive": false, "index": 4 },
                    { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 5 },
                    { "tooltipName": "Contract Statement List", "isActive": false, "index": 6 },
                    { "tooltipName": "Participant Share List", "isActive": false, "index": 7 },
                    { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 8 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 9 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }

            case "TV":
                {
                    let oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                    { "tooltipName": "Contract Statement List", "isActive": false, "index": 2 },
                    { "tooltipName": "Define Statement Terms", "isActive": false, "index": 3 },
                    { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 4 },
                    { "tooltipName": "Participant Share List", "isActive": false, "index": 5 },
                    { "tooltipName": "Bonus List", "isActive": false, "index": 6 },
                    { "tooltipName": "Generate Statements", "isActive": false, "index": 7 }
                    ];
                    let newArray = oldArray.filter((entry) => {
                        return activeIndex >= entry.index
                    }).map((entry) => {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
        }
    }
}

class StmtWizardDetails {
    ctype: string;
    load: string;
    contractId: number;
    wizardId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    wizardType: string;
    wizardTVStmtId: number;
    selectedObligation: string;
}

class WizardTvStmts {
    wizardTVStmtId: number;
    sameAsStmtId: number;
    stmtDescription: string;
}

export const ContractTypes = {
    Gross: "GROSS",
    Net: "NET",
    Bonus: "BONUS",
    Breakeven: "BREAKEVEN",
    AGBreakeven: "A.G.BREAKEVEN",
    Other: "OTH"
}