import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService, RowClassArgs } from "../../kendo.component";
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setup-talentlookup-pymtholds',
    templateUrl: './talentlookuppymtholds.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTalentLookupPymtHoldsComponent extends BaseComponent {
    public isOpenedSearch: boolean = false;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Payment Holds", itemValue: "/residuals/setup/talentlookup-pymt-holds" };
        this.entity = new Entity();
        this.searchModel = {};
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.searchModel = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
        if (this.searchModel)
            this.getGridAndHeader();
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    private getGridAndHeader() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ StakeholderId: this.searchModel.stakeholderId }, this.controllerName),
        this.service.SearchData({ StakeholderId: this.searchModel.stakeholderId }, this.controllerName)]).subscribe(results => {
            this.entity = results[0].json().entity;
            this.bindGrid(results[1]);
            this.isLoading = false;
        }, error => { this.isLoading = false; });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public onStakeholderFlyoffSelect(e) {
        this.searchModel = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
        this.getGridAndHeader();
        this.isOpenedSearch = false;
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            red: context.dataItem.paymentsHeld == 'Y'
        };
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.taxNo = this.maskTaxId(item.taxNo);
            });
        }
    }

    GridModel = [{ field: 'loanOutBeneficaiary', title: 'Loan Out/ Beneficiary', width: 250, filterable: true },
    { field: 'taxNo', title: 'Tax ID', width: 120, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'holdPayment', title: 'Hold Payments', width: 120, filterable: true },
    { field: 'corporation', title: 'Corporation', width: 90, filterable: true },
    { field: 'beneficiary', title: 'Beneficiary ', width: 80, filterable: true },
    { field: 'empId', title: 'EMP ID', width: 90, filterable: true, filter: "numeric", format: "{0:d}" },
    { field: 'company', title: 'Company', width: 100, filterable: true },
    { field: 'castList', title: 'Cast List ', width: 70, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'paymentsHeld', title: 'Payments Held', width: 100, filterable: true }];
}

class Entity { }