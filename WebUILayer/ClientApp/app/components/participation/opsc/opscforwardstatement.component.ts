import { NgModule, Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'opsc-forwardstatement',
    templateUrl: './opscforwardstatement.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})



export class OPSCForwardStatement extends BaseComponent {

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Input("windoFlag") windoFlag: any;
    @Input("rowNumber") rowNumber: any;
    @Input('mode') mode;
    @Input("rowSeqNbr") rowSeqNbr: any;

    @Input("statementkey") STATMENTKEY: any;
    @Input("payee_id") PAYEE_ID: any;
    @Input('paris_contract_id') PARIS_CONTRACT_ID: any;
    @Input("statement_day_id") STATEMENT_DAY_ID: any;
    @Input("free_form_contract_id") FREE_FORM_CONTRACT_ID: any;
    @Input("opscstatmentdetailentity") STATEMENTDETAILENTITY: any;
    @Input("levels") levels: any;
    @Input("users") users: any;


    private showBinacular: boolean;
    private stmtSectionList: Array<ItemData>;
    private contentTypeList: Array<ItemData>;
    private flyOffMode: string = '';
    private tempFlyoffRow: any;

    myCheckDetailEntity: CheckDetailEntity;

    localVariables: LocalVariables;

    mLevels: Array<ItemData>;

    private myMyTestVariable: any;
    private blnCanSave: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();

        this.controllerName = "OPSCStatementQueue";

        this.myCheckDetailEntity = new CheckDetailEntity();
        this.localVariables = new LocalVariables();

    }

    ngOnInit() {

        
        this.setEntity();

        console.log("ngOnInit");

        console.log("setEntity");

        console.log("levels");

        console.log(this.levels);

        console.log("users");

        console.log(this.users);

        this.mLevels = new Array<ItemData>();

        for (var _i = 0; _i < this.levels.length; _i++) {


            var mitemData = new ItemData();

            mitemData.itemData = this.levels[_i].itemData;

            mitemData.itemValue = this.levels[_i].itemValue.toString();

            this.mLevels.push(mitemData);

        }


        console.log("STATEMENTDETAILENTITY");

        console.log(this.STATEMENTDETAILENTITY);

        this.isLoading = false;


    }

    private setEntity() {


        console.log("opscforwardstatement.component.ts");

        console.log("setEntity");



    }

    private fillAutocompletes() {


        console.log("opscforwardstatement.component.ts");

        console.log("fillAutocompletes");


    }

    private onCheckDateChange(value) {

        this.localVariables.CHECKDATE = value;


    }


    private onAssignLevelChange(value) {

        this.localVariables.AssignToLevel_val = value;
        this.localVariables.AssignToLevel = this.getItemDataFromContainer(this.mLevels, value);        
        if ((value = '(Received)') || (value = '(Receivable)')) {
            this.blnCanSave = true;
        }
        //else if(this.localVariables.AssignToUser_val != null)
        //{
        //    this.blnCanSave = true;
        //}


    }

    private onAssignUserChange(value) {
        
        this.localVariables.AssignToUser_val = value;
        this.localVariables.AssignToUser = this.getItemDataFromContainer(this.users, value);
        if (this.localVariables.AssignToLevel != null) {
            this.blnCanSave = true;
        }

    }



    private onClickSave() {

        this.isLoading = true;

        this.STATEMENTDETAILENTITY.forwardStatementEntity.statementkey          = this.STATEMENTDETAILENTITY.statementkey;
        this.STATEMENTDETAILENTITY.forwardStatementEntity.freeformstatementid = this.STATEMENTDETAILENTITY.freeformstatementid;
        this.STATEMENTDETAILENTITY.forwardStatementEntity.levelassignedto       = this.localVariables.AssignToLevel_val;
        this.STATEMENTDETAILENTITY.forwardStatementEntity.assignedtouserid      = this.localVariables.AssignToUser_val;

        this.STATEMENTDETAILENTITY.updateflag = "fs";
        this.STATEMENTDETAILENTITY.flag = 1;

        this.controllerName = "OPSCStatementQueue";

        console.log("about to save");

        

        try {


            this.service.InsertUpdateData(this.STATEMENTDETAILENTITY, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.entity.addRowEntity = null;
                    this.onSaveSuccess.emit(this.message);
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }

            },
                function (error) { this.isLoading = false; });

        }
        catch (Error) {

            let bozo = Error.message;

            console.log("error");
            console.log(bozo);

            this.isLoading = false;

        }






    }

    closeChild() {



    }

    valuechange(value) {


    }

    private openFlyoffSearch(mode) {




    }

    public postClearFlyOffSearch(source) {




    }

    private onClickflyoff(e) {



    }

    private ondblClickflyoff(e) {




    }

    private closeSearch() {


    }

    private onFlyOffOk() {



    }

    private onClickDelete() {


    }

}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    rowNumber: any;
    addRowEntity: AddRowEntity = new AddRowEntity();
}

class AddRowEntity {
    rowLabel: string = null;
    stmtSectionCd: any = null;
    selectedStmtSectionData: string = null;
    startRecalcInd: boolean;
    pageBreakInd: boolean;
    carryForwardInd: boolean;
    itemDesc: string = null;
    insertItemCd: string = null;
    insertItemContentCd: any = null;
    selectedcontentTypeData: string = null;
}

class LocalVariables {
    CHECKDATE: Date;
    AssignToUser: any;
    AssignToUser_val: any;
    AssignToLevel: any;
    AssignToLevel_val: any;
}

class CheckDetailEntity {

    PARIS_CONTRACT_ID: any;
    STATEMENT_DAY_ID: string;
    PAYEE_ID: any;
    CHECKKEY: any;
    STATEMENTKEY: string;
    CHECKDATE: string;
    CHECKNUMBER: string;
    CHECKAMOUNT: string;
    SEGCHECKKEY: string;
    SEGSTMTKEY: string;
    MESSAGE: string;


}

