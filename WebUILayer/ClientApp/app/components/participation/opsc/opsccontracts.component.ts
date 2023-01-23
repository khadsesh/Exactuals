import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ActionFlags, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'opsc-contracts',
    templateUrl: './opsccontracts.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})

export class OPSCContractsComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;

    private opscStatementResult: any[];
    private opscStatementData: GridDataResult;
    private opscStatementState: State = { skip: this.state.skip, take: this.state.take };

    //private opscUsersResult: any[];
    //private opscUsersData: GridDataResult;
    //private opscUsersState: State = { skip: this.state.skip, take: this.state.take };

    private opscPrepUsersResult: any[];
    private opscPrepUsersData: GridDataResult;
    private opscPrepUsersState: State = { skip: this.state.skip, take: this.state.take };

    private opscMgrUsersResult: any[];
    private opscMgrUsersData: GridDataResult;
    private opscMgrUsersState: State = { skip: this.state.skip, take: this.state.take };

    private opscPaymentTypeResult: any[];
    private opscPaymentTypeData: GridDataResult;
    private opscPaymentTypeState: State = { skip: this.state.skip, take: this.state.take };

    private opscScheduleTypeResult: any[];
    private opscScheduleTypeData: GridDataResult;
    private opscScheduleTypeState: State = { skip: this.state.skip, take: this.state.take };

    //private opscPrioritiesResult: any[];
    //private opscPrioritiesData: GridDataResult;
    //private opscPrioritiesState: State = { skip: this.state.skip, take: this.state.take };

    private localVariables: LocalVariables;

    //private opscProductOwnerResults: any[];
    //private opscProductOwnerData: GridDataResult;
    //private opscProductOwnerState: State = { skip: this.state.skip, take: this.state.take };

    private opscProductDivisionResults: any[];
    private opscProductDivisionData: GridDataResult;
    private opscProductDivisionState: State = { skip: this.state.skip, take: this.state.take };


    private opscStatementCycleResults: any[];
    private opscStatementCycleData: GridDataResult;
    private opscStatementCycleState: State = { skip: this.state.skip, take: this.state.take };


    private opscStatementConfig = this.cloneGridConfig();

    private searchEntity: Entity;

    private fetchDetailEntity: FetchDetailEntity;

    private blnShowAddPanel: boolean;

    private myTestEntity: any;

    private myEditEntity: any;

    private varInterval: any;

    isOpenedAddStatement: boolean;
    private statementPopupPageMode: any;

    private isOpenViewStatement: boolean = false;

    private isOpenContractReport: boolean = false;

    private statement_entity: any;

    private lastTabIndex: any;

    private bReturnFromStatementView: boolean = false;

    private rowToDelete: any;
    public ParisMappedInd: boolean;

    //PRS-611
    private opscUpdateContractID: any;
    private opscUpdatePARISContractID: any;
    private opscUpdateFreeFormContractID: any;
    private opscUpdateGroupID: any;

    private selectedContractID: any;
    private selectedPARISContractID: any;
    private selectedFreeFormContractID: any;
    private selectedGroupID: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public fservice: FlyOffSearchService, private zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);

        this.statementPopupPageMode = UserMessages.PageModeAdd;



        //this.isLoading = true;
        this.entity = new Entity();

        this.blnShowAddPanel = false;

        this.autoDataSource = new AutoDataSource();

        this.searchEntity = new Entity();

        this.localVariables = new LocalVariables();

        //this.localVariables.priorityList = new Array<ItemData>();

        this.localVariables.specificationAssignment = new Array<ItemData>();

        this.localVariables.preparationAssginment = new Array<ItemData>();

        this.localVariables.managerAssginment = new Array<ItemData>();

        this.localVariables.paymentType = new Array<ItemData>();

        //this.localVariables.productOwner = new Array<ItemData>();

        this.localVariables.productDivision = new Array<ItemData>();

        this.localVariables.opscScheduleTypes = new Array<ItemData>();

        this.localVariables.opscScheduleCycles = new Array<ItemData>();

        this.localVariables.selectedprepassignment = "";
        this.localVariables.selectedmanassignment = "";

        this.fetchDetailEntity = new FetchDetailEntity();

    }

    private onSelectStatementRow(value) {
        console.log("onSelectStatementRow(value)");
        console.log(value);

    }

    private onDoubleClickStatementRow(value) {
        this.isLoading = true;
        console.log("onDoubleClickStatementRow(value)");
        console.log(value);
        let myfetchdetailentity = new FetchDetailEntity();
        myfetchdetailentity.CONTRACTID = value.dataItem.contractid;
        myfetchdetailentity.IS_PARIS_ONLY = value.dataItem.iS_PARIS_ONLY;
        myfetchdetailentity.PARIS_CONTRACT_ID = value.dataItem.pariS_CONTRACT_ID;
        myfetchdetailentity.PAYEE_ID = value.dataItem.payeE_ID;
        myfetchdetailentity.STATEMENTKEY = value.dataItem.statementkey;
        myfetchdetailentity.STATEMENT_DAY_ID = value.dataItem.statemenT_DAY_ID;
        myfetchdetailentity.FREE_FORM_CONTRACT_ID = value.dataItem.freE_FORM_CONTRACT_ID;
        myfetchdetailentity.FREEFORMSTATEMENTID = value.dataItem.freeformstatementid;

        console.log("myfetchdetailentity");
        console.log(myfetchdetailentity);

        console.log("this.about to do the fetch.");

        this.statement_entity = this.service.SearchDataForDetail(myfetchdetailentity, "OPSCStatementQueue").subscribe(

            result => {

                console.log(result.json().entity);

                this.statement_entity = result.json().entity;

                this.isOpenViewStatement = true;
                console.log("completed the fetch");
                console.log("this.statement_entity");
                console.log(this.statement_entity);

                this.isLoading = false;

            });

    }

    public setContractType(entity: any) {
        if (entity.pariS_CONTRACT_ID != 0 && entity.pariS_CONTRACT_ID != null && entity.pariS_CONTRACT_ID != '')
            this.ParisMappedInd = true;
        else if (entity.IS_PARIS_ONLY == 1)
            this.ParisMappedInd = true;
        else
            this.ParisMappedInd = false;
    }

    public getAllMappingsReport() {
        this.isLoading = true;

        let request: excel_gen_queue = new excel_gen_queue();

        request.sql_command = "EXEC DBO.NPC_SP_PAR_OPSC_GET_ALL_MAPPINGS_CALLER";
        request.document_description = "OPSC ALL MAPPINGS ";

        request.flag = 1;

        this.controllerName = "GenericExcelGenerationRequest";

        console.log("about to save");


        try {


            this.service.InsertUpdateData(request, "GenericExcelGenerationRequest").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {

                    this.showMessage("Successfully queued All Mapping Report, you will receive an email shortly.", "All Mapping Report Queued.");

                    this.isLoading = false;
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);

                    this.isLoading = false;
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



    private onViewContractReport() {

        this.isOpenContractReport = true;

    }


    public hideAllTabsShowIndex(index: any) {

        console.log("hideAllTabsShowIndex: index");

        let i = 0;

        // Get all elements with class="tabcontent" and hide them
        let tabcontent = document.getElementsByClassName("tabcontent");
        for (i = 0; i < tabcontent.length; i++) {

            let thiselement = <any>tabcontent[i];

            thiselement.style.display = "none";
        }

        // Get all elements with class="tablinks" and remove the class "active"
        let tablinks = document.getElementsByClassName("tablinks");
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active", "");
        }

        document.getElementsByClassName("tablinks")[index].className += " active";

        let topelement = <any>document.getElementsByClassName("tabcontent")[index];

        topelement.style.display = "block";



    }


    private closeViewStatementDialog() {


        this.isOpenViewStatement = false;
        this.bReturnFromStatementView = true;
        this.getGridSelectedRecord(this.fetchDetailEntity);


    }


    private closeViewContractReport() {

        this.isOpenContractReport = false;

    }

    private onAssignmentChange(value) {

        this.entity.specuserid = value;
        this.entity.specassignment = this.getItemDataFromContainer(this.localVariables.specificationAssignment, value);
        
        console.log("onAssignmentChange");
        console.log(this.entity.prep);
       console.log(this.entity.specassignment);

    }

    private onPrepChange(value) {

        this.entity.prepuserid = value;
        this.entity.prepassignment = this.getItemDataFromContainer(this.localVariables.preparationAssginment, value);
        console.log("onPrepChange");
        console.log(this.entity.prepuserid);
        console.log(this.entity.prepassignment);

    }

    // (onChange)="onManagerChange(value)"
    private onManagerChange(value) {

        this.entity.manuserid = value;
        this.entity.mgr = value;
        this.entity.manassignment = this.getItemDataFromContainer(this.localVariables.managerAssginment, value);

        console.log("onManagerChange");
        console.log(this.entity.manuserid);
        console.log(this.entity.manassignment);


    }

    //private onPriorityChange(value) {

    //    this.entity.priority = value;

    //}

    //(onValueChange)="onOwnerChange($value)"
    //private onOwnerChange(value) {

        //this.entity.owner = value;

        //console.log("onOwnerChange(value)");
        //console.log(value);
        //console.log(this.entity.owner);

    //}

    // (onValueChange)="onPaymentTypeChange($event)"
    private onPaymentTypeChange(value) {

        console.log("onPaymentTypeChange(value)");

        console.log(value);

        this.entity.paymenttype = value;
        this.entity.paytypedesc = this.getItemDataFromContainer(this.localVariables.paymentType, value);

        console.log("this.entity.paymenttype");
        console.log(this.entity.paymenttype);
        console.log("this.entity.paytypedesc");
        console.log(this.entity.paytypedesc);


    }

    private onChangeOwner(value) {
        this.entity.ownerId = value;
        this.entity.owner = this.getItemData(this.autoDataSource.ownerList, value, null);
    }

    private fillAutoComplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ }, ApiActionName.GetOPSCOwnerList).subscribe(result => {
            this.autoDataSource.ownerList = result.json();
            this.isLoading = false;
        }, errData => {
            this.isLoading = false;
        });
    }


    private isValidDate(date) {
        return date && Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date);
    }

    // (onChange) = "onChangeReleaseDate($event)"
    private onChangeReleaseDate(value) {

        try {


            console.log("onChangeReleaseDate(value)");

            if (!this.isValidDate(value)) {
                console.log(value);
                console.log("is not a valid date");
                return;
            }
            else {
                console.log(value);
            }
            //this.localVariables.AddReleaseDate = value;
        }
        catch (Error) {

            let bozo = Error.message;
            console.log("error in onChangeReleaseDate(value)");
            console.log(bozo);

        }


    }


    // (onChange) = "onInitialPeriodChange($event)"
    private onInitialPeriodChange(value) {

        try {


            console.log("onInitialPeriodChange(value)");

            if (!this.isValidDate(value) && !(value > (new Date("01/01/1901")))) {
                console.log(value);
                console.log("is not a valid date");
                return;
            }
            else {
                console.log(value);
            }
            //this.localVariables.AddReleaseDate = value;


            if (!(value > (new Date("01/01/1901")))) {

                console.log("Date is less than: 01/01/1901");
                return;

            }


        }
        catch (Error) {

            let bozo = Error.message;
            console.log("error in onInitialPeriodChange(value)");
            console.log(bozo);
            return;
        }


        if (!(value > (new Date("01/01/1901")))) {

            console.log("Date is less than: 01/01/1901");
            return;

        }
        else {
            console.log("VALUE IS GREATER THAN: 01/01/1901");

            console.log(value);

            //this.localVariables.AddReleaseDate = value;

            console.log("this.localVariables.AddReleaseDate");

            console.log(this.localVariables.AddReleaseDate);

            let myinterval = setInterval(() => {
                this.setFutureDatesBasedOnEndPeriod(value);
                clearInterval(myinterval);

            }, 2000); // check every 2sec

        }





    }


    setFutureDatesBasedOnEndPeriod(value) {

        if (value == null) {
            return;
        }

        console.log("setFutureDatesBasedOnEndPeriod(value)");

        console.log(value);

        this.localVariables.FIRSTPERIODEND = value;

        console.log("this.localVariables.FIRSTPERIODEND");

        console.log(this.localVariables.FIRSTPERIODEND);

        this.localVariables.FIRSTPERIODDUEDATE = new Date(this.localVariables.FIRSTPERIODEND);

        this.localVariables.FIRSTPERIODDUEDATE.setDate(this.localVariables.FIRSTPERIODEND.getDate() + parseInt(this.entity.mthlydays));

        console.log("this.localVariables.FIRSTPERIODDUEDATE");

        console.log(this.localVariables.FIRSTPERIODDUEDATE);

        this.localVariables.FIRSTPERIODEND_S = this.datePipe.transform(this.localVariables.FIRSTPERIODEND, 'MM/dd/yyyy');

        console.log("this.localVariables.FIRSTPERIODEND_S");

        console.log(this.localVariables.FIRSTPERIODEND_S);

        this.localVariables.FIRSTPERIODDUEDATE_S = this.datePipe.transform(this.localVariables.FIRSTPERIODDUEDATE, 'MM/dd/yyyy');

        console.log("this.localVariables.FIRSTPERIODDUEDATE_S");

        console.log(this.localVariables.FIRSTPERIODDUEDATE_S);


        this.localVariables.SECONDPERIODEND = new Date(this.addMonths(this.localVariables.FIRSTPERIODEND, 1));

        console.log("this.localVariables.SECONDPERIODEND");

        console.log(this.localVariables.SECONDPERIODEND);

        this.localVariables.SECONDPERIODEND_S = this.datePipe.transform(this.localVariables.SECONDPERIODEND, 'MM/dd/yyyy');

        console.log("this.localVariables.SECONDPERIODEND_S");

        console.log(this.localVariables.SECONDPERIODEND_S);


        this.localVariables.SECONDPERIODDUEDATE = new Date(this.localVariables.SECONDPERIODEND);

        this.localVariables.SECONDPERIODDUEDATE.setDate(this.localVariables.SECONDPERIODEND.getDate() + parseInt(this.entity.mthlydays));

        this.localVariables.SECONDPERIODDUEDATE_S = this.datePipe.transform(this.localVariables.SECONDPERIODDUEDATE, 'MM/dd/yyyy');

        console.log("this.localVariables.SECONDPERIODDUEDATE");

        console.log(this.localVariables.SECONDPERIODDUEDATE);

        console.log("this.localVariables.SECONDPERIODDUEDATE_S");

        console.log(this.localVariables.SECONDPERIODDUEDATE_S);


        this.localVariables.THIRDPERIODEND = new Date(this.addMonths(this.localVariables.SECONDPERIODEND, 1));

        console.log("this.localVariables.THIRDPERIODEND");

        console.log(this.localVariables.THIRDPERIODEND);

        this.localVariables.THIRDPERIODEND_S = this.datePipe.transform(this.localVariables.THIRDPERIODEND, 'MM/dd/yyyy');

        console.log("this.localVariables.THIRDPERIODEND_S");

        console.log(this.localVariables.THIRDPERIODEND_S);



        this.localVariables.THIRDPERIODDUEDATE = new Date(this.localVariables.THIRDPERIODEND);

        this.localVariables.THIRDPERIODDUEDATE.setDate(this.localVariables.THIRDPERIODEND.getDate() + parseInt(this.entity.mthlydays));

        console.log("this.localVariables.THIRDPERIODDUEDATE");

        console.log(this.localVariables.THIRDPERIODDUEDATE);


        this.localVariables.THIRDPERIODDUEDATE_S = this.datePipe.transform(this.localVariables.THIRDPERIODDUEDATE, 'MM/dd/yyyy');

        console.log("this.localVariables.THIRDPERIODDUEDATE_S");

        console.log(this.localVariables.THIRDPERIODDUEDATE_S);



        console.log("end of dealio");




    }

    private addMonths(date, months) {
        let d = date.getDate();
        date.setMonth(date.getMonth() + +months);
        if (date.getDate() != d) {
            date.setDate(0);
        }
        return date;
    }


    // (onValueChange)="onDivisionChange($event)"
    private onDivisionChange(value) {

        console.log("onDivisionChange(value)");

        this.entity.division = value;

        console.log(value);

    }

    // onspecificationAssignmentChange($event)
    private onspecificationAssignmentChange(value) {
        this.entity.specassignment = value;

        //alert(this.entity.scheduletype);

    }

    // onpreparationAssginmentChange($event)
    private onpreparationAssginmentChange(value) {
        this.entity.prepassignment = value;
    }

    // onmanagerAssginmentChange($event)
    private onmanagerAssginmentChange(value) {
        this.entity.manassignment = value;

        //alert(this.entity.scheduletype);

    }

    // (onValueChange)="onStatementScheduleTypeChange($event)"
    private onStatementScheduleTypeChange(value) {
        this.entity.scheduletype = value;
        this.entity.scheduletype = this.getItemDataFromContainer(this.localVariables.opscScheduleTypes, value);
        //alert(this.entity.scheduletype);

    }


    // (onValueChange) = "onStatementCycleChange($event)"
    private onStatementCycleChange(value) {


        this.entity.firststatementcycle = value;


        //alert(this.entity.firststatementcycle);



    }

    public closeFreeFormContractAdd() {


        try {

            let returnbtn = <any>document.getElementsByClassName("p-btn-return")[0];
            returnbtn.click();
        }
        catch (Error) {

            let bozo = Error.message;

            console.log("error in closeFreeFormContractAdd()");
            console.log(bozo);


        }


    }

    public updateContract() {
        this.isLoading = true;

        console.log("a this.entity a");

        console.log(this.entity);

        let briefflag = <any>document.getElementById("briefflag");
        if (briefflag.checked) {

            this.entity.briefflag = "1";
        }
        else {
            this.entity.briefflag = "0";
        }


        let cofiflag = <any>document.getElementById("cofiflag");
        if (cofiflag.checked) {
            this.entity.cofiflag = "1";
        }
        else {
            this.entity.cofiflag = "0";
        }

        let stmtqueueflag = <any>document.getElementById("stmtqueueflag");
        if (stmtqueueflag.checked) {
            this.entity.stmtonqueueflag = "1";
        }
        else {
            this.entity.stmtonqueueflag = "0";
        }

        // set the flag to 1 for update.
        this.entity.flag = 1;

        //add contract 
        this.entity.saveupdateflag = "ucn";


        try {

            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();


                if (this.message.status) {

                    setTimeout(() => {
                        this.showToastrMessage("Successfully Updated Contract", '', ToasterType.Success);
                    }, 1000);

                    this.isLoading = false;

                    this.performSearch();

                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });

        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }






    }




    public saveFreeFormContract() {

        this.isLoading = true;

        console.log("a this.entity a");

        console.log("this.localVariables.InitialReleasedate");
        console.log(this.localVariables.InitialReleasedate);

        console.log("this.localVariables.AddReleaseDate");
        console.log(this.localVariables.AddReleaseDate);

        console.log("localVariables.DUEDATE");
        console.log(this.localVariables.DUEDATE);

        console.log("localVariables.RELEASEDATE");
        console.log(this.localVariables.RELEASEDATE);


        let bValidReleaseDate: boolean = true;
        let bValidDueDate: boolean = true;
        let bHasName: boolean = true;
        let validReleaesDateMessage: string = "";
        let validDueDateMesssage: string = "";
        let validNameMessage: string = "";
        let errorMessage: string = "";

        try {

            //if ((typeof this.localVariables.RELEASEDATE === 'undefined') || (this.localVariables.RELEASEDATE == null) || (!this.isValidDate(this.localVariables.RELEASEDATE) || !(this.localVariables.RELEASEDATE > (new Date("01/01/1901")))))

            if ((typeof this.localVariables.RELEASEDATE === 'undefined') || (this.localVariables.RELEASEDATE == null)
                //|| (!this.isValidDate(this.localVariables.RELEASEDATE) || !(this.localVariables.RELEASEDATE > (new Date("01/01/1901"))))
            ) {

                validReleaesDateMessage = "Please enter a valid Release Date for the contract.";
                bValidReleaseDate = false;
            }
        }
        catch (Error) {

            validReleaesDateMessage = "Please enter a valid Release Date for the contract.";
            bValidReleaseDate = false;
            console.log(validDueDateMesssage);
            console.log(Error.message);

        }

        try {

            //if ((typeof this.localVariables.DUEDATE === 'undefined') || (this.localVariables.DUEDATE == null) || (!this.isValidDate(this.localVariables.DUEDATE) || !(this.localVariables.DUEDATE > (new Date("01/01/1901"))))) 
            if ((typeof this.localVariables.DUEDATE === 'undefined') || (this.localVariables.DUEDATE == null)
                //|| !(this.localVariables.DUEDATE > (new Date("01/01/1901"))) 
                //|| (!this.isValidDate(this.localVariables.DUEDATE) || !(this.localVariables.DUEDATE > (new Date("01/01/1901"))))
            ) {

                validDueDateMesssage = "Please enter a valid Initial Due Date for the contract.";
                bValidDueDate = false;
            }
        }
        catch (Error) {


            validDueDateMesssage = "Please enter a valid Initial Due Date for the contract.";
            bValidDueDate = false;
            console.log(validDueDateMesssage);
            console.log(Error.message);
        }


        if (!bValidReleaseDate && !bValidDueDate) {
            errorMessage = validReleaesDateMessage + "\r\n" + validDueDateMesssage;
        }

        if (!bValidReleaseDate && bValidDueDate) {
            errorMessage = validReleaesDateMessage;
        }

        if (!bValidDueDate && bValidReleaseDate) {
            errorMessage = validDueDateMesssage;
        }

        /*
        alert(bValidDueDate);

        alert(bValidReleaseDate);

        alert(errorMessage);
        */


        if (errorMessage.length > 0) {
            this.showMessage(errorMessage, "Please Correct Contract Dates");
            this.isLoading = false;
            return;
        }



        this.entity.initialperiodend = new Date(this.localVariables.DUEDATE);
        this.entity.releasedate = new Date(this.localVariables.RELEASEDATE);
        this.entity.stmtschedtype = this.entity.scheduletype;

        let add_briefflag = <any>document.getElementById("add_briefflag");
        if (add_briefflag.checked) {

            this.entity.briefflag = "1";
        }
        else {
            this.entity.briefflag = "0";
        }


        let add_cofiflag = <any>document.getElementById("add_cofiflag");
        if (add_cofiflag.checked) {
            this.entity.cofiflag = "1";
        }
        else {
            this.entity.cofiflag = "0";
        }

        let add_stmtonqueueflag = <any>document.getElementById("add_stmtonqueueflag");
        if (add_stmtonqueueflag.checked) {
            this.entity.stmtonqueueflag = "1";
        }
        else {
            this.entity.stmtonqueueflag = "0";
        }



        // work on the days. ...
        if ((typeof this.entity.mthlytil === 'undefined') || (this.entity.mthlytil == null)) {
            this.entity.mthlytil = 0;
        }

        if ((typeof this.entity.mthlydays === 'undefined') || (this.entity.mthlydays == null)) {
            this.entity.mthlydays = 0;
        }


        if ((typeof this.entity.qtrlytil === 'undefined') || (this.entity.qtrlytil == null)) {
            this.entity.qtrlytil = 0;
        }

        if ((typeof this.entity.qtrlydays === 'undefined') || (this.entity.qtrlydays == null)) {
            this.entity.qtrlydays = 0;
        }

        if ((typeof this.entity.semitil === 'undefined') || (this.entity.semitil == null)) {
            this.entity.semitil = 0;
        }

        if ((typeof this.entity.semidays === 'undefined') || (this.entity.semidays == null)) {
            this.entity.semidays = 0;
        }

        if ((typeof this.entity.anntil === 'undefined') || (this.entity.anntil == null)) {
            this.entity.anntil = 0;
        }

        if ((typeof this.entity.anndays === 'undefined') || (this.entity.anndays == null)) {
            this.entity.anndays = 0;
        }








        console.log(this.entity);





        // set the flag to 1 for update.
        this.entity.flag = 1;

        //add contract 
        this.entity.saveupdateflag = "afc";



        try {


            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();


                if (this.message.status) {

                    setTimeout(() => {
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    }, 1000);

                    this.onReturn();
                    this.clearCriteria();

                    this.searchEntity.PRODUCTNAME = this.entity.productname;

                    this.performSearch();



                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });

        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }






    }

    // am here 


    public onSelectGridRow(value) {

        console.log("onSelectGridRow(value)");
        console.log(value);

        //this.selectedCheckkey = value.dataItem.checkkey;
        //this.bdeleteEnabled = true;


        if ((value.dataItem.freE_FORM_CONTRACT_ID != 0) || value.dataItem.contractid != 0) {
            console.log("can delete");

            this.rowToDelete = value.dataItem;
        }
        else {
            this.rowToDelete = null;
            this.overrideActualAccessControl(false, true, false);
        }

    }

    private onClickDelete() {
        if ((typeof this.rowToDelete === 'undefined') || (this.rowToDelete == null)) {

            this.showMessage("Please select a free form contract to be deleted", "Please Select Contract To Delete");

            return;

        }

        this.entity.FREE_FORM_CONTRACT_ID = this.rowToDelete.freE_FORM_CONTRACT_ID;
        this.entity.CONTRACTID = this.rowToDelete.contractid;
        this.entity.GROUP_ID = this.rowToDelete.grouP_ID;
        this.entity.PARIS_CONTRACT_ID = this.rowToDelete.pariS_CONTRACT_ID;

        this.entity.flag = 1;

        //delete contract 
        this.entity.saveupdateflag = "dlt";

        try {


            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();


                if (this.message.status) {

                    setTimeout(() => {
                        this.showToastrMessage("Successfully Deleted Contract", '', ToasterType.Success);
                    }, 2000);

                    this.performSearch();

                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.disableSaveButton = false;
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });

        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }


        //commenting this delete block
        //if ((typeof this.rowToDelete === 'undefined') || (this.rowToDelete == null) )
        //{

        //    this.showMessage("Please select a free form contract to be deleted", "Please Select Contract To Delete");

        //    return;

        //}

        //this.entity.FREE_FORM_CONTRACT_ID = this.rowToDelete.freE_FORM_CONTRACT_ID;
        //this.entity.CONTRACTID = this.rowToDelete.contractid;
        //this.entity.GROUP_ID = this.rowToDelete.grouP_ID;
        //this.entity.PARIS_CONTRACT_ID = this.rowToDelete.pariS_CONTRACT_ID;


        //try {

        //    this.isLoading = true;

        //    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
        //        this.message = result.json();


        //        if (this.message.status) {

        //            setTimeout(() => {
        //                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
        //            }, 1000);

        //            this.isLoading = false;
        //            this.performSearch();

        //        }
        //        else {
        //            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        //            this.disableSaveButton = false;
        //        }
        //        this.isLoading = false;
        //    },
        //        function (error) { this.isLoading = false; });

        //}
        //catch (Error) {

        //    let bozo = Error.message;

        //    console.log(bozo);

        //}       

    }


    public onClickAdd() {


        this.blnShowAddPanel = true;

        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.setTogglePanel(true, true, true);

        console.log("this.togglePanel.ShowPanelResult");
        console.log(this.togglePanel.ShowPanelResult);

        console.log("this.togglePanel.showPanelDetail");
        console.log(this.togglePanel.showPanelDetail);

        console.log("this.togglePanel.showPanelUpdate");
        console.log(this.togglePanel.showPanelUpdate);


        let checkExist = setInterval(function () {

            if ($('#Specification').length) {

                document.getElementsByClassName("tablinks")[0].className += " active";

                let topelement = <any>document.getElementsByClassName("tabcontent")[0];

                topelement.style.display = "block";

                console.log("Exists!");
                clearInterval(checkExist);

            }

        }, 100); // check every 100ms



        this.myTestEntity = new Entity();

        this.myEditEntity = new Entity();

        this.myTestEntity.FREE_FORM_CONTRACT_ID = 0;
        this.myTestEntity.CONTRACTID = 0;
        this.myTestEntity.IS_PARIS_ONLY = 0;
        this.myTestEntity.PARIS_CONTRACT_ID = 0;
        this.myTestEntity.PAYEE_ID = 0;


        this.isLoading = true;
        this.myEditEntity = this.service.SearchDataForDetail(this.myTestEntity, this.controllerName).subscribe(

            result => {

                console.log(result.json().entity);

                this.myEditEntity = result.json().entity;

                this.entity = this.myEditEntity;

                console.log("This entity");

                console.log(this.entity);

                this.unwindEntity();

                this.entity.mthlytil = 24;
                this.entity.mthlydays = 30;
                this.entity.qtrlytil = 8;
                this.entity.qtrlydays = 30;
                this.entity.semitil = 4;
                this.entity.semidays = 30;
                this.entity.anntil = 999;
                this.entity.anndays = 90;

                this.entity.firststatementcycle = null;
                this.localVariables.statementcycle = null;

                this.isLoading = false;

            });
        this.localVariables.RELEASEDATE = null;
        this.localVariables.DUEDATE = null;

        this.localVariables.BRIEFFLAG = false;
        this.localVariables.COFIFLAG = false;
        this.localVariables.STMTONQUEUEFLAG = false;

        this.ChangePanSizeToMin();

    }

    public switchTab(evt, tabname) {

        console.log("switchTab(evt, tabname)");

        console.log(tabname);

        // Declare all variables
        let i = 0;


        // Get all elements with class="tabcontent" and hide them
        let tabcontent = document.getElementsByClassName("tabcontent");
        for (i = 0; i < tabcontent.length; i++) {

            let thiselement = <any>tabcontent[i];

            thiselement.style.display = "none";
        }

        // Get all elements with class="tablinks" and remove the class "active"
        let tablinks = document.getElementsByClassName("tablinks");
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active", "");
        }

        // Show the current tab, and add an "active" class to the button that opened the tab

        document.getElementById(tabname).style.display = "block";


        evt.currentTarget.className += " active";


    }



    public postonSelectGridRow(e) {

        this.handleGridRowSelect(e);
        this.getGridSelectedRecord({ CONTRACTID: this.entity.CONTRACTID, FREE_FORM_CONTRACT_ID: this.entity.FREE_FORM_CONTRACT_ID, PARIS_CONTRACT_ID: this.entity.PARIS_CONTRACT_ID, GROUP_ID: this.entity.GROUP_ID });

    }

    public postSelectedRecord() {

        document.getElementsByClassName("tablinks")[0].className += " active";

        let topelement = <any>document.getElementsByClassName("tabcontent")[0];

        topelement.style.display = "block";

        this.unwindEntity();

        this.ChangePanSizeToMin();

        if (this.bReturnFromStatementView) {
            this.hideAllTabsShowIndex(4);
            this.bReturnFromStatementView = false;
        }


    }

    public unwindEntity() {

        this.opscStatementResult = this.entity.opscStatementQueueRecords;        

        console.log("DUMPING STATEMENT RESULTS:");
        console.log(this.opscStatementResult);

        console.log("DUMPING CONTRACT RESULTS:");
        console.log(this.entity);

        if (this.opscStatementResult) {

            this.opscStatementResult.forEach((d) => {
                if (d.PERIODEND != null)
                    d.PERIODEND = new Date(this.datePipe.transform(d.PERIODEND, Formats.DateFormat));
                if (d.DUEDATE != null)
                    d.DUEDATE = new Date(this.datePipe.transform(d.DUEDATE, Formats.DateFormat));
                //if (d.photoBeginDate != null)
                //    d.photoBeginDate = new Date(this.datePipe.transform(d.photoBeginDate, Formats.DateFormat));
            });

        }


        this.opscStatementData = { data: this.opscStatementResult, total: this.opscStatementResult.length };

        //am here
        this.opscStatementConfig.height = 200;

        //this.opscUsersResult = this.entity.opscUsers;  
        this.opscPrepUsersResult = this.entity.opscPrepUsers;
        this.opscMgrUsersResult = this.entity.opscMgrUsers;

        //this.opscUsersData = { data: this.opscUsersResult, total: this.opscUsersResult.length };        
        this.opscPrepUsersData = { data: this.opscPrepUsersResult, total: this.opscPrepUsersResult.length };
        this.opscMgrUsersData = { data: this.opscMgrUsersResult, total: this.opscMgrUsersResult.length };

        this.opscPaymentTypeResult = this.entity.opscPaymentTypes;

        this.opscPaymentTypeData = { data: this.opscPaymentTypeResult, total: this.opscPaymentTypeResult.length };

        //this.opscPrioritiesResult = this.entity.opscPriorities;

        //this.opscPrioritiesData = { data: this.opscPrioritiesResult, total: this.opscPrioritiesResult.length };

        this.opscScheduleTypeResult = this.entity.opscScheduleTypes;

        this.opscScheduleTypeData = { data: this.opscScheduleTypeResult, total: this.opscScheduleTypeResult.length };

        //this.opscProductOwnerResults = this.entity.opscProductOwners;

        //this.opscProductOwnerData = { data: this.opscProductOwnerResults, total: this.opscProductOwnerResults.length };

        this.opscProductDivisionResults = this.entity.opscProductDivisions;

        this.opscProductDivisionData = { data: this.opscProductDivisionResults, total: this.opscProductDivisionResults.length };

        if (this.entity.releasedate != '0001-01-01T00:00:00') {
            this.localVariables.ReleaseDate = this.datePipe.transform(this.ConvertToDateFormat(this.entity.releasedate), 'MM/dd/yyyy');
        }

        this.localVariables.AddReleaseDate = this.ConvertToDateFormat(this.entity.releasedate);

        this.localVariables.InitialReleasedate = this.ConvertToDateFormat(this.entity.initialperiodend);

        this.opscStatementCycleResults = this.entity.opscStatementCycles;

        this.opscStatementCycleData = { data: this.opscStatementCycleResults, total: this.opscStatementCycleResults.length };

        this.localVariables.selectedprepassignment = this.entity.prepassignment;
        this.localVariables.selectedmanassignment = this.entity.manassignment;
        this.PopDropDownData();

        this.setFutureDatesBasedOnEndPeriod(new Date(this.entity.initialperiodend));
    }


    private onclickSaveCheckSuccess(message) {
        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                //this.isOpenedItemRefDlg = false;
                this.isOpenedAddStatement = false;
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);

                //this.iSelectedTab = 2;
                //this.getGridSelectedRecord(this.fetchDetailEntity);
                //this.hideAllTabsShowIndex(1);
            }
            else

                this.isOpenedAddStatement = false;

            //this.iSelectedTab = 2;
            //this.getGridSelectedRecord(this.fetchDetailEntity);
            //this.hideAllTabsShowIndex(1);

            return;
        }
        if (message.status) {

            //this.isOpenedAddCheckDlg = false;

            this.isOpenedAddStatement = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);


            //this.iSelectedTab = 2;
            //this.getGridSelectedRecord(this.fetchDetailEntity);
            //this.hideAllTabsShowIndex(1);


        }
    }



    public PopDropDownData() {

        //for (var _i = 0; _i < this.opscPrioritiesResult.length; _i++) {

        //    var mitemData = new ItemData();

        //    mitemData.itemData = this.entity.opscPriorities[_i].priority;

        //    mitemData.itemValue = this.entity.opscPriorities[_i].priority;

        //    this.localVariables.priorityList.push(mitemData);

        //}

        for (var _i = 0; _i < this.opscProductDivisionResults.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.entity.opscProductDivisions[_i].division;

            mitemData.itemValue = this.entity.opscProductDivisions[_i].division;

            this.localVariables.productDivision.push(mitemData);

        }

        //for (var _i = 0; _i < this.opscProductOwnerResults.length; _i++) {

        //    var mitemData = new ItemData();

        //    mitemData.itemData = this.entity.opscProductOwners[_i].owner;

        //    mitemData.itemValue = this.entity.opscProductOwners[_i].owner;

        //    this.localVariables.productOwner.push(mitemData);

        //}


        for (var _i = 0; _i < this.opscStatementCycleResults.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.entity.opscStatementCycles[_i].sdescription;

            mitemData.itemValue = this.entity.opscStatementCycles[_i].stype;

            this.localVariables.opscScheduleCycles.push(mitemData);

            if (this.entity.firststatementcycle != null) {

                if (mitemData.itemValue.toString().toLowerCase() == this.entity.firststatementcycle.toString().toLowerCase()) {

                    this.localVariables.statementcycle = this.entity.opscStatementCycles[_i].sdescription;

                }
            }

        }


        /*
        for (var _i = 0; _i < this.opscUsersResult.length; _i++) {

            var mitemData = new ItemData();


            try {

                let lastfirstfull = this.entity.opscUsers[_i].lastname.toString().trim() + ", " + this.entity.opscUsers[_i].firstname.toString().trim();

                mitemData.itemData = lastfirstfull;

                mitemData.itemValue = this.entity.opscUsers[_i].eid;

                this.localVariables.specificationAssignment.push(mitemData);

                this.localVariables.preparationAssginment.push(mitemData);

                this.localVariables.managerAssginment.push(mitemData);

            }
            catch (Error) {

                let bozo = Error.message;
                console.log("error in popdropdowndataforsearch");
                console.log(bozo);
                console.log("position");
                console.log(_i);

            }



        }
        */
        this.localVariables.preparationAssginment = new Array<ItemData>();
        for (var _i = 0; _i < this.opscPrepUsersResult.length; _i++) {

            var mitemData = new ItemData();

            try {
                let lastfirstfull = this.entity.opscPrepUsers[_i].fullname.toString().trim();
                mitemData.itemData = lastfirstfull;
                mitemData.itemValue = this.entity.opscPrepUsers[_i].systeM_USERID;
                this.localVariables.preparationAssginment.push(mitemData);
            }
            catch (Error) {

                let bozo = Error.message;
                console.log("error in popdropdowndataforsearch");
                console.log(bozo);
                console.log("position");
                console.log(_i);
            }
        }

        this.localVariables.managerAssginment = new Array<ItemData>();
        for (var _i = 0; _i < this.opscMgrUsersResult.length; _i++) {

            var mitemData = new ItemData();

            try {
                let lastfirstfull = this.entity.opscMgrUsers[_i].fullname.toString().trim();
                mitemData.itemData = lastfirstfull;
                mitemData.itemValue = this.entity.opscMgrUsers[_i].systeM_USERID;
                this.localVariables.managerAssginment.push(mitemData);
            }
            catch (Error) {

                let bozo = Error.message;
                console.log("error in popdropdowndataforsearch");
                console.log(bozo);
                console.log("position");
                console.log(_i);
            }
        }

        for (var _i = 0; _i < this.opscPaymentTypeResult.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.entity.opscPaymentTypes[_i].paytypedesc;

            mitemData.itemValue = this.entity.opscPaymentTypes[_i].paymenttype;

            //let myvalue = mitemData.itemValue.toString();

            if (this.entity.paymenttype != null) {

                if (mitemData.itemValue.toString().toLowerCase() == this.entity.paymenttype.toString().toLowerCase()) {
                    this.localVariables.paymenttype = this.entity.opscPaymentTypes[_i].paytypedesc;
                }
            }
            this.localVariables.paymentType.push(mitemData);
        }

        for (var _i = 0; _i < this.opscScheduleTypeResult.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.entity.opscScheduleTypes[_i].sdescription;

            mitemData.itemValue = this.entity.opscScheduleTypes[_i].stype;

            //let myvalue = mitemData.itemValue.toString();
            if (this.entity.stmtschedtype != null) {
                if (mitemData.itemValue.toString().toLowerCase() == this.entity.stmtschedtype.toString().toLowerCase()) {

                    this.localVariables.scheduletype = this.entity.opscScheduleTypes[_i].sdescription;

                }
            }
            this.localVariables.opscScheduleTypes.push(mitemData);
        }



    }



    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {

        console.log("handleGridRowSelect(e)");
        console.log("e.dataItem");
        console.log(e.dataItem);


        this.fetchDetailEntity.FREE_FORM_CONTRACT_ID = e.dataItem.freE_FORM_CONTRACT_ID;
        this.fetchDetailEntity.CONTRACTID = e.dataItem.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = e.dataItem.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = e.dataItem.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = e.dataItem.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = e.dataItem.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = e.dataItem.statemenT_DAY_ID;
        
        this.getGridSelectedRecord(this.fetchDetailEntity);
        this.setContractType(this.entity);
        //this.localVariables.selectedCallLetterId = e.dataItem.callLetterId;


    }

    public performSearch() {

        this.blnShowAddPanel = false;

        try {

            let resultdiv = <any>document.getElementById("resultsgridrow");

            resultdiv.style.display = "block";
        }
        catch (Error) {
            let bozo = Error.message;
        }


        let int_element = <any>document.getElementById("is_international");

        console.log("int_element");
        console.log(int_element);


        if (int_element.checked) {

            this.searchEntity.is_international = 1;
        }
        else {
            this.searchEntity.is_international = 0;
        }





        console.log(this.searchEntity);




        //save the thing into the browser local storage
        if (localStorage.getItem("savedContractSearch")) {
            localStorage.removeItem("savedContractSearch");
            localStorage.setItem("savedContractSearch", JSON.stringify(this.searchEntity));
        }
        else {
            localStorage.setItem("savedContractSearch", JSON.stringify(this.searchEntity));
        }

        this.getGridData(this.searchEntity);

    }

    private closeAddStatementDialog() {


        this.isOpenedAddStatement = false;

        this.hideAllTabsShowIndex(4);

    }


    private emitSuccessfulCycle(message) {

        console.log("emitSuccessfulCycle");



        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);

                console.log("in here");

                this.getGridSelectedRecord(this.fetchDetailEntity);
                this.hideAllTabsShowIndex(4);
            }
            else

                this.getGridSelectedRecord(this.fetchDetailEntity);
            this.hideAllTabsShowIndex(4);

            this.isOpenViewStatement = false;

            return;
        }
        if (message.status) {

            this.isOpenViewStatement = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);

            this.getGridSelectedRecord(this.fetchDetailEntity);

            this.hideAllTabsShowIndex(4);

        }



    }

    private onClickAddStatementSuccess(message) {

        this.bReturnFromStatementView = true;

        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);

                this.getGridSelectedRecord(this.fetchDetailEntity);
                this.hideAllTabsShowIndex(4);
            }
            else

                this.getGridSelectedRecord(this.fetchDetailEntity);
            this.hideAllTabsShowIndex(4);
            return;
        }
        if (message.status) {

            this.isOpenedAddStatement = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);

            this.getGridSelectedRecord(this.fetchDetailEntity);

            this.hideAllTabsShowIndex(4);

        }


    }


    public displayAddOffCycleStatement() {

        this.isOpenedAddStatement = true;

    }


    public clearCriteria() {

        this.searchEntity = new Entity();

        localStorage.removeItem("savedContractSearch");


    }



    ngOnInit() {


        //this.overrideActualAccessControl(false, true, true);

        this.setWindowAccessId(this.globalSettings);

        this.SetSpliterHeight(window.innerHeight);

        //this.getGridData(null);

        this.customGridConfig = this.cloneGridConfig();
        this.fillAutoComplete();

        if (localStorage.getItem("savedContractSearch")) {

            this.searchEntity = JSON.parse(localStorage.getItem("savedContractSearch"));

            this.performSearch();

            return;

        }


    }
    public onFilterProductName(value) {
        this.searchEntity.PRODUCTNAME = value.trim();
        if (value.trim().length >= 2) {
            this.autoservice.GetListItemData({ itemData: this.searchEntity.PRODUCTNAME }, ApiActionName.GetOPSCProductList).subscribe(result => {
                this.autoDataSource.productNameList = result.json();
            }, errData => {
                this.isLoading = false;
            });
        }
    }

    public onChangeProductName(value) {
        this.autoDataSource.productNameList = null;
        this.autoDataSource.productNameList = [];
        this.searchEntity.PRODUCTNAME = value ? value : null;        
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    GridModel = [

        { field: 'is_paris_only', title: 'Only In Paris', width: 300, filterable: true, hidden: true },
        { field: 'payee_id', title: 'Payee Id', width: 300, filterable: true, hidden: true },
        { field: 'group_id', title: 'Group ID', width: 300, filterable: true, hidden: true },
        { field: 'paris_contract_id', title: 'Paris Contract ID', width: 300, filterable: true, hidden: true },
        { field: 'contractid', title: 'Contract ID', width: 300, filterable: true, hidden: true },
        { field: 'productname', title: 'Product Name', width: 300, filterable: true },
        { field: 'productno', title: 'Product No', width: 200, filterable: true },
        { field: 'partid', title: 'Part ID', width: 250, filterable: true },
        { field: 'lastname', title: 'Last Name', width: 150, filterable: true },
        { field: 'firstname', title: 'First Name', width: 150, filterable: true },
        { field: 'parttype', title: 'Part Type', width: 100, filterable: true },
        { field: 'stmttype', title: 'Stmt Type', width: 100, filterable: true },
        { field: 'company', title: 'Company', width: 360, filterable: true },
        { field: 'vendor', title: 'Vendor ID/EMPL ID', width: 150, filterable: true },
        { field: 'payee', title: 'Payee', width: 300, filterable: true }


    ]

    public OPSCStatementGridModel = [


        { field: 'free_form_contract_id', title: 'free form contract id', width: 300, filterable: true, hidden: true },
        { field: 'is_paris_only', title: 'Only In Paris', width: 300, filterable: true, hidden: true },
        { field: 'payee_id', title: 'Payee Id', width: 300, filterable: true, hidden: true },
        { field: 'group_id', title: 'Group ID', width: 300, filterable: true, hidden: true },
        { field: 'paris_contract_id', title: 'Paris Contract ID', width: 300, filterable: true, hidden: true },
        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'contractid', title: 'contractid', width: 40, filterable: true, hidden: true },
        { field: 'status', title: 'Status', width: 75, filterable: true, hidden: true },
        { field: 'periodend', title: 'Period End', width: 78, filterable: true, filter: 'date', type: "date" },
        { field: 'duedate', title: 'Due Date', width: 78, filterable: true, filter: 'date', type: "date" },
        { field: 'cycle', title: 'Cycle', width: 70, filterable: true },
        { field: 'productname', title: 'Product Name', width: 250, filterable: true },
        { field: 'productno', title: 'Product No', width: 120, filterable: true },
        { field: 'partid', title: 'Part ID', width: 250, filterable: true },
        { field: 'grossamount', title: 'Gross Amount', width: 120, filterable: false, format: "{0:$#,##0;($#,##0)}", alignment: 'text-right' },
        { field: 'negativetype', title: 'Negative Type', width: 90, filterable: true },
        //{ field: 'priority', title: 'Priority', width: 88, filterable: true },
        { field: 'parttype', title: 'Part Type', width: 88, filterable: true },
        { field: 'stmttype', title: 'Stmt Type', width: 88, filterable: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true, hidden: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true },
        { field: 'stmtlvl', title: 'Stmt Level', width: 90, filterable: true },
        { field: 'owner', title: 'Owner', width: 100, filterable: true },
        { field: 'producttype', title: 'Product Type', width: 100, filterable: true },
        { field: 'offschedreason', title: 'Off Sched Reason', width: 120, filterable: true },
        //{ field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}", alignment: 'text-right' },
        { field: 'payee', title: 'Payee', width: 120, filterable: true },
        { field: 'paytypedesc', title: 'Pay Type', width: 85, filterable: true },
        { field: 'cbspendingdate', title: 'cbspendingdate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'receivabledate', title: 'receivabledate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'maileddate', title: 'Mailed Date', width: 78, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checkdate', title: 'Check Date', width: 78, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checknumber', title: 'Check Number', width: 75, filterable: true, format: "{0:c}" },
        { field: 'checkamount', title: 'Check Amount', width: 120, filterable: false, format: "{0:$#,##0;($#,##0)}", alignment: 'text-right' },
        { field: 'notes', title: 'notes', width: 40, filterable: true, hidden: true }


    ]




}

class FetchDetailEntity {

    FREE_FORM_CONTRACT_ID: any;
    IS_PARIS_ONLY: any;
    PAYEE_ID: any;
    GROUP_ID: any;
    PARIS_CONTRACT_ID: any;
    CONTRACTID: any;
    STATEMENTKEY: any;
    STATEMENT_DAY_ID: any;
    FREEFORMSTATEMENTID: any;

}

class Entity {

    FREE_FORM_CONTRACT_ID: any;
    IS_PARIS_ONLY: any;
    PAYEE_ID: any;
    GROUP_ID: any;
    PARIS_CONTRACT_ID: any;
    CONTRACTID: any;
    INITIALPERIODEND: Date;
    RELEASEDATE: Date;
    PRODUCTNAME: string;
    STMTSCHEDTYPE: string;
    PRODUCTNO: string;
    PARTID: string;
    //PRIORITY: string;
    PARTTYPE: string;
    STMTTYPE: string;
    SPECUSERID: string;
    SPECASSIGNMENT: string;
    PREPUSERID: string;
    PREPASSIGNMENT: string;
    MANUSERID: string;
    MANASSIGNMENT: string;
    MGR: string;
    DIVISION: string;
    PAYMENTTYPE: string;
    PAYTYPEDESC: string;
    ownerId: number;
    owner: string;
    PRODUCTTYPE: string;
    COFIFLAG: string;
    BRIEFFLAG: string;
    STMTONQUEUEFLAG: string;
    PLANSELECTION: string;
    PAYEE: string;
    COMPANY: string;
    PARTNAME: string;
    VENDOR: string;
    MTHLYTIL: any;
    MTHLYDAYS: any;
    QTRLYTIL: any;
    QTRLYDAYS: any;
    SEMITIL: any;
    SEMIDAYS: any;
    ANNTIL: any;
    ANNDAYS: any;
    FIRSTSTATEMENTCYCLE: any;
    NOTES: string;
    FIRSTNAME: string;
    LASTNAME: string;
    is_international: any;
}

class LocalVariables {

    FIRSTPERIODEND: Date;
    FIRSTPERIODEND_S: string;
    FIRSTPERIODDUEDATE: Date;
    FIRSTPERIODDUEDATE_S: string;
    SECONDPERIODEND: Date;
    SECONDPERIODEND_S: string;
    SECONDPERIODDUEDATE: Date;
    SECONDPERIODDUEDATE_S: string;
    THIRDPERIODEND: Date;
    THIRDPERIODEND_S: string;
    THIRDPERIODDUEDATE: Date;
    THIRDPERIODDUEDATE_S: string;

    RELEASEDATE: Date;
    PERIODEND: Date;
    DUEDATE: Date;
    MAILEDDATE: Date;

    AddReleaseDate: Date;

    ReleaseDate: string;
    InitialReleasedate: Date;

    paymenttype: string;

    scheduletype: string;

    statementcycle: string;

    //priorityList: Array<ItemData>;
    specificationAssignment: Array<ItemData>;
    preparationAssginment: Array<ItemData>;
    managerAssginment: Array<ItemData>;
    paymentType: Array<ItemData>;
    //productOwner: Array<ItemData>;
    productDivision: Array<ItemData>;
    opscScheduleTypes: Array<ItemData>;
    opscScheduleCycles: Array<ItemData>;

    COFIFLAG: boolean;
    BRIEFFLAG: boolean;
    STMTONQUEUEFLAG: boolean;

    selectedprepassignment: string;
    selectedmanassignment: string;

}

class excel_gen_queue {

    public sql_command: any;
    public is_email_action: any;
    public email_address: any;
    public is_download_action: any;
    public download_url: any;
    public created_by: any;
    public created_dt: any;
    public updated_by: any;
    public updated_dt: any;
    public status_cd: any;
    public error_data: any;
    public document_description: any;
    public flag: any;

}

class AutoDataSource {
    productNameList: Array<ItemData> = [];
    ownerList: Array<ItemDataInteger> = [];
}


