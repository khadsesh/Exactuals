import { Component, ViewContainerRef, Router, Input, EventEmitter, Output, NgZone, ViewChild, ElementRef, ViewEncapsulation } from '../../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogCloseResult, DialogResult } from '@progress/kendo-angular-dialog';
import { UserMessages } from '../../../common/constants';
import { MessageComponent } from "../../../common/message.component";
import { Observable } from "rxjs/Observable";
import { ControllerURLMapperComponent } from '../../../common/controllerurlmapper.component';
import { GlobalSettings } from '../../../../config/global-settings';

@Component({
    selector: 'contract-search',
    templateUrl: './contractsearch.component.html',
    encapsulation: ViewEncapsulation.None
})

export class ContractSearchComponent extends ControllerURLMapperComponent {
    @Input('isOpenedSearch') isOpenedSearch: boolean = false;
    @Input('menuData') menuData;
    @Input('isSearchRequired') isSearchRequired: boolean = true;
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('selectedContractGroup') selectedContractGroup;

    @Output('ondblClick')
    ondblClick = new EventEmitter<any>();

    @Output('getGroupProductReport')
    getGroupProductReport = new EventEmitter<any>();
    @Output("getNaturalSourceHeight")
    getNaturalsourceHeight = new EventEmitter<any>();

    @ViewChild('naturalSource') naturalSourceElementView: ElementRef;

    public entity: any;
    public tempEntity: any;
    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    ngOnInit() {
        this.selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
    }

    ngDoCheck() {
        this.getNaturalsourceHeight.emit(this.naturalSourceElementView.nativeElement.offsetHeight);
    }

    private openContractFlyoffSearch() {
        this.isOpenedSearch = true;
        this.tempEntity = null;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private ondblClickContract(e) {
        this.entity = e.dataItem;
        this.setEventActionParam();
    }
    private onGetProductReportClick(e) {
        this.getGroupProductReport.emit(this.entity);
        
    }

    private selectContract(e) {
        this.tempEntity = e.dataItem;
    }


    private onclickOk() {
        if (this.tempEntity) {
            this.entity = this.tempEntity;
            this.setEventActionParam();
            this.tempEntity = null;
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    private setEventActionParam() {
        this.isOpenedSearch = false;
        localStorage.setItem("selectedContractGroup", JSON.stringify({
            "contractGroupName": this.entity.contractGroupName, "groupId": this.entity.contractGroupId, "contractNumber": this.entity.contractNumber,
            "contractId": this.entity.contractId, "stakeHolderName": this.entity.stakeHolderName, "cgFlag": "C", "nodeDescription": this.entity.nodeDescription
        }))
        localStorage.removeItem("selectedSetupStmtNode");
        this.ondblClick.emit(this.entity);
    }

    private onMenuTypeChange(value) {
        if (value) {
            if (value == '/participation/setup-contract-adjustment-report') {
                let selectedNode: any;
                selectedNode = JSON.parse(localStorage.getItem("selectedNode"));
                if ((selectedNode.nodeType == 'CO' || selectedNode.nodeType == 'CG') && selectedNode.nodeId1 > 0) {
                    this.updateWinTag(value);
                    this.zone.run(() =>
                        this._router.navigate([value]))
                }
                else {
                    //this.showMessage("Please select a Contract group or a Contract"); 
                }
            }
            else {
                this.updateWinTag(value);
                this.zone.run(() =>
                    this._router.navigate([value]))
            }
        }
    }

    private updateWinTag(url) {
        this.globalSettings.winTagId = this.controllerurlMapper.find(i => i.itemURL === url).winTagId;
        this.globalSettings.winTagDesc = this.controllerurlMapper.find(i => i.itemURL === url).winTagDesc;
        this.globalSettings.screenNotInUse = this.controllerurlMapper.find(i => i.itemURL === url).screenNotInUse;
    }

    private showMessage(content: string, title: string = UserMessages.showMessageTitle, userMessages: Array<string> = null): Observable<DialogResult> {
        const dialog: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        const messageInfo = dialog.content.instance;
        messageInfo.message = content;
        messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
        return dialog.result;
    }
}
