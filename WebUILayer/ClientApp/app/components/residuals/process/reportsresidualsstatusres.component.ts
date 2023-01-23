import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsresidualsstatusres',
    templateUrl: './reportsresidualsstatusres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsResidualsStatusResComponent extends BaseComponent {
    public selectedMenuValue: any;
    public companyList: Array<ItemData>;
    public eraProductTypeList: Array<ItemData>;
    public recipientList: Array<ItemData>;
    public obligationList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: null, itemData: 'ALL' },
    { itemValue: '1', itemData: 'YES' }, { itemValue: '0', itemData: 'NO' }, { itemValue: '-1', itemData: 'TBD' }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.selectedMenuValue = { itemData: "Residuals Status", itemValue: "/residuals/process/reports-residual-status" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutoComplete();
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser"),
        this.autoservice.GetListItemData({ sort: 1 }, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ sort: 1 }, ApiActionName.GetERAProductTypeList)
        ]).subscribe(results => {
            this.recipientList = results[0].json();
            this.searchModel.currentUser = results[1].json().entity.userId;
            this.companyList = results[2].json();
            this.eraProductTypeList = results[3].json();
            this.showDefault();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private showDefault() {
        this.onChangeAutocomplete(this.getItemFromContainer(this.eraProductTypeList, null, false), 'eraProductTypeList');
        this.onChangeAutocomplete(this.getItemFromContainer(this.obligationList, null, false), 'obligationList');
        this.onChangeAutocomplete(this.getItemFromContainer(this.companyList, null, false), 'companyList');
        this.onChangeAutocomplete(this.getItemFromContainer(this.recipientList, this.searchModel.currentUser), 'recipientList');
    }

    public onChangeAutocomplete(value, mode) {
        switch (mode) {
            case 'companyList':
                this.searchModel.companyCode = value.itemValue;
                this.searchModel.companyDesc = value;
                break;
            case 'eraProductTypeList':
                this.searchModel.eRAProductTypeCode = value.itemValue;
                this.searchModel.eRAProductTypeDesc = value;
                break;
            case 'obligationList':
                this.searchModel.obligationCode = value.itemValue;
                this.searchModel.obligationDesc = value;
                break;
            case 'recipientList':
                this.searchModel.recipientCode = value.itemValue;
                this.searchModel.recipientDesc = value;
                break;
            default:
                break;
        }
    }

    public onClickExtract() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.showMessage("Your request has been submitted and will be e-mailed to the specified recipient");
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickClear() {
        this.showDefault();
    }
}

class SearchModel { }