import { Component, ViewContainerRef, NgZone, Router, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, AppsettingsModel } from '../../common/constants';

@Component({
    selector: 'setupcontractsnapshot',
    templateUrl: './setupcontractsnapshot.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractSnapshotComponent extends BaseComponent {
    private selectedNode: any;
    private selectedContractGroup: any;
    private mySelection: Object[] = [];
    private sectionCodeArray: any[];   
    private exceptionMode: number = 1;
    private selectall: boolean;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private render: Renderer2) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.config.selectable.mode = 'multiple';
        this.selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.controllerName = "SetupContractSnapshot";
    }

    ngOnInit() {
        this.gridSearch();        
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private gridSearch() {
        this.isLoading = true;
        this.service.SearchData({}, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.gridData = { data: this.GridResult, total: this.GridResult.length };
                this.postGridDataLoad();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.gridData = { data: this.entity, total: 0 };
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private postGridDataLoad() {
        this.mySelection = [];
        let j: number = 0;
        this.GridResult.forEach((d) => {
            if (d.includeIndicator) {
                j++;
                this.mySelection[j] = d;
            }
        });
    }

    private onMultiselectGrid(SelectItems) {
        this.mySelection = SelectItems;
    }

    private onSelectAllChange(selectAllState) {
        this.selectall = selectAllState == 'checked' ? true : false;
    }

    private onClickPrint() {
        let sectionCodeDS: string = '|';
        let sectionCodeST: string = '|';
        let sectionCode: string = '';
        if (this.mySelection.length > 0) {
            this.mySelection.forEach((d) => {
                sectionCode += (d as Entity).sectionCode + '|';
            });
            this.sectionCodeArray = sectionCode.split('|');
            this.sectionCodeArray.forEach((d) => {
                if (d.slice(0, 2) == 'DS')
                    sectionCodeDS += d + '|';
                else
                    if (d != '')
                        sectionCodeST += d + '|';
            });
          // TBD with Nikhil Patel
         /*var hgt = 400;
            var wdt = 980;
            var winLeft = (screen.width - wdt) / 2;
            var winTop = (screen.height - hgt) / 2;            
            window.open(this.appsettingsData.parisAsIsAppDtls.url + '/commonfiles/CrystalReports/openreportado.asp?reportname=par/ContSnapShot.rpt&databasename=' +
                this.appsettingsData.database.databaseName + '&ServerName=' + this.appsettingsData.database.dBServerName + '&RParam=&MProcName=' + (this.exceptionMode == 1 ? 'npc_sp_par_getset_consnap_rep_rpt' : 'npc_sp_par_getset_consnap_rep_rpt_full_details')
                + '&addl_param=' + this.selectedNode.nodeId1 + ',' + (this.selectedNode.nodeType == 'CG' ? 'G' : 'C') + ',' + sectionCodeST + ',' + this.exceptionMode +
                '&SubReport_ind=1&SubReportName1=ContractDeal&SubReportName2=ContractHead&SProcName1=' +
                (this.exceptionMode == 1 ? 'npc_sp_par_getset_consnap_rep_rpt' : 'npc_sp_par_getset_consnap_rep_rpt_full_details') + '&SProcName2=npc_sp_par_getcont_header_rpt&sparam1=' +
                this.selectedNode.nodeId1 + ',' + (this.selectedNode.nodeType == 'CG' ? 'G' : 'C') + ',' + sectionCodeDS + ',' + this.exceptionMode +
                '&sparam2=' + this.selectedNode.nodeId1 + ',' + (this.selectedNode.nodeType == 'CG' ? 'G' : 'C') + '&PrintOnlyInd=0&rpt_title=Contract Snapshot&turnoff_working='
                , "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft)*/
            return false;
        }
        else
            this.showMessage("Please select at least one section to print.");
    }

    GridModel = [{
        field: 'sectionId',
        title: 'SectionId',
        width: 150,
        filterable: true,
        hidden: true,
    }, {
        field: 'sectionCode',
        title: 'SectionCode',
        width: 150,
        filterable: true,
        hidden: true,
    }, {
        field: 'includeIndicator',
        title: 'IncludeIndicator',
        width: 150,
        filterable: true,
        hidden: true,
    }, {
        field: 'sectionName',
        title: 'Section',
        width: 150,
        filterable: true,
    }];
}

class Entity {
    sectionCode: string = '';
}