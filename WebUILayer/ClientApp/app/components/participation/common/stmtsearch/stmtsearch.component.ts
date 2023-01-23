import { Component, ViewContainerRef, Router, Input, EventEmitter, Output, NgZone, ViewChild, ElementRef } from '../../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogCloseResult, DialogResult } from '@progress/kendo-angular-dialog';
import { UserMessages } from '../../../common/constants';
import { MessageComponent } from "../../../common/message.component";
import { Observable } from "rxjs/Observable";
import { ControllerURLMapperComponent } from '../../../common/controllerurlmapper.component';
import { GlobalSettings } from '../../../../config/global-settings';

@Component({
    selector: 'stmt-search',
    templateUrl: './stmtsearch.component.html',
})

export class StmtSearchComponent extends ControllerURLMapperComponent {
    @Input('isOpenedSearch') isOpenedSearch: boolean = false;
    @Input('menuData') menuData;
    @Input('isSearchRequired') isSearchRequired: boolean = true;
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('selectedContractGroup') selectedContractGroup;
    private selectedStmtNode: any;
    @Output('ondblClick')
    ondblClick = new EventEmitter<any>();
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
        this.selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
    }

    private openStmtFlyoffSearch() {
        this.isOpenedSearch = true;
        this.tempEntity = null;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private ondblClickStmt(e) {
        this.entity = e.dataItem;
        this.setEventActionParam();
    }

    private selectStmt(e) {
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
        localStorage.setItem("selectedSetupStmtNode", JSON.stringify({
            "nodeId": "Statements", "nodeId1": this.entity.statementId,
            "nodeParentId": null, "nodeParentId1": this.entity.contractId,
            "nodeType": "STMT", "nodeDescription": this.entity.obligationNumber, "contractNumber": "STMT" + this.entity.statementId
            , "rootId": this.entity.statementId
        }));
        localStorage.setItem("selectedContractGroup", JSON.stringify({
            "contractGroupName": this.entity.contractGroupDescription, "groupId": this.entity.groupId, "contractNumber": this.entity.obligationNumber,
            "contractId": this.entity.contractId, "stakeHolderName": this.entity.stakeholderName, "cgFlag": 'C', "nodeDescription": null
        }))

        this.ondblClick.emit(this.entity);
    }

    private onMenuTypeChange(value) {
        if (value) {
            let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
            if (value == "/participation/setup-contract-adjustment-report") {
                localStorage.removeItem("adjustmentReportMetadata");
                localStorage.setItem("setupStmtToAdjustmentReportMetadata", JSON.stringify({ "calledFrom": "/participation/setup-stmt" }));
            }
            if (value != "/participation/setup-stmt" && selectedSetupStmtNode && (selectedSetupStmtNode.nodeType != 'STMT' || selectedSetupStmtNode.nodeDescription == "Statements")) {
                this.showMessage("Please Select a Statement on the Tree View");
                this.selectedMenuValue = { itemData: "Statement Hierarchy", itemValue: "/participation/setup-stmt" }
                return false;
            }
            this.updateWinTag(value);
            this.zone.run(() =>
                this._router.navigate([value]))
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
