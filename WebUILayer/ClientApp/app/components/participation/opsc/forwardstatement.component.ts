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
    templateUrl: './forwardstatement.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})



export class ForwardOPSCStatement extends BaseComponent {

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
    @Input("opscstatmentdetailentity") STATEMENTDETAILENTITY : any;


    private showBinacular: boolean;
    private stmtSectionList: Array<ItemData>;
    private contentTypeList: Array<ItemData>;
    private flyOffMode: string = '';
    private tempFlyoffRow: any;

    myCheckDetailEntity: CheckDetailEntity;
    myLocalVariables: localVariables;

    private myMyTestVariable: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();

        this.controllerName = "OPSCStatementQueue";

        this.myCheckDetailEntity = new CheckDetailEntity();
        this.myLocalVariables = new localVariables();

    }

    ngOnInit() {

        this.setEntity();


    }

    private setEntity() {


        console.log("addcheck.component.ts");

        console.log("setEntity");


        

    }

    private fillAutocompletes() {


        console.log("addcheck.component.ts");

        console.log("fillAutocompletes");


    }

    private onCheckDateChange(value) {

        this.myLocalVariables.CHECKDATE = value;


    }



    private onClickSave() {


        console.log("addcheck.component.ts.onClickSave()");

        this.isLoading = true;

        console.log(this.PARIS_CONTRACT_ID);
        console.log(this.PAYEE_ID);
        console.log(this.STATMENTKEY);
        console.log(this.STATEMENT_DAY_ID);

        //am here

        this.myCheckDetailEntity.CHECKDATE = this.datePipe.transform(this.myLocalVariables.CHECKDATE, 'MM/dd/yyy');

        this.myCheckDetailEntity.CHECKKEY           = 1;
        this.myCheckDetailEntity.STATEMENTKEY       = this.STATMENTKEY;
        ////this.myCheckDetailEntity.CHECKAMOUNT        = '12.15';
        //this.myCheckDetailEntity.SEGCHECKKEY        = '123456';
        //this.myCheckDetailEntity.SEGSTMTKEY         = '123456';
        this.myCheckDetailEntity.PARIS_CONTRACT_ID  = this.PARIS_CONTRACT_ID;
        this.myCheckDetailEntity.PAYEE_ID           = this.PAYEE_ID;
        this.myCheckDetailEntity.STATEMENT_DAY_ID = this.STATEMENT_DAY_ID;

        this.STATEMENTDETAILENTITY.opscUpdateCheck

        this.STATEMENTDETAILENTITY.opscUpdateCheck.pariS_CONTRACT_ID = this.STATEMENTDETAILENTITY.pariS_CONTRACT_ID;
        this.STATEMENTDETAILENTITY.opscUpdateCheck.statemenT_DAY_ID = this.STATEMENTDETAILENTITY.statemenT_DAY_ID; 
        this.STATEMENTDETAILENTITY.opscUpdateCheck.payeE_ID = this.STATEMENTDETAILENTITY.payeE_ID ;
        this.STATEMENTDETAILENTITY.opscUpdateCheck.checkdate = this.myCheckDetailEntity.CHECKDATE;
        this.STATEMENTDETAILENTITY.opscUpdateCheck.checknumber = this.myCheckDetailEntity.CHECKNUMBER;
        this.STATEMENTDETAILENTITY.opscUpdateCheck.checkamount  = this.myCheckDetailEntity.CHECKAMOUNT;


        console.log(this.STATEMENTDETAILENTITY.opscUpdateCheck);

        console.log(this.STATEMENTDETAILENTITY);

        console.log(this.controllerName);

        console.log(this.myCheckDetailEntity);

        
        // set the flag to 1 for update.
        this.STATEMENTDETAILENTITY.flag = 1;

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
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });

        }
        catch (Error)
        {

            let bozo = Error.message;

            console.log(bozo);

        }



        

        /*
				@checkkey = 1
				,@statementkey = 1
				,@checkdate = @checkdate
				,@checknumber = 1
				,@checkamount = 12.15
				,@segcheckkey = '123456'
				,@segstmtkey = '123456'
				,@paris_contract_id = 6897
				,@payee_id = 5603
				,@statement_day_id = 20190630

        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.addRowEntity = null;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });

        */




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

class localVariables
{
    CHECKDATE: Date;
}

class CheckDetailEntity 
{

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

