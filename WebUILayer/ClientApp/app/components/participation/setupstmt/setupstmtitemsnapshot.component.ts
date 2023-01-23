import { Component, ViewContainerRef, NgZone, AfterViewInit, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { DialogService } from "../../kendo.component";
import { BaseTreeComponent, SelectedNode } from "../../common/basetree.component";

@Component({
    selector: 'setupstmt-itemsnapshot',
    templateUrl: './setupstmtitemsnapshot.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemSnapshotComponent extends BaseComponent {
    private selectedContractGroup: any;
    private headerSetupContract: string = '';
    private treeViewHeightMain: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.selectedMenuValue = '/participation/setup-stmt-itemsnapshot';
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
        }
        else {
            this.showMessage('Please select a Statement');
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeightMain = this.setTreeViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }
}