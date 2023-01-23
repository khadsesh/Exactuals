import { NgModule, Component, ViewContainerRef, Router, ViewChild, NgZone, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ActionFlags, ToasterType } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { OPSCForwardStatement } from './opscforwardstatement.component';
import { AddOPSCCheckComponent } from './addcheck.component';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'opsc-viewstatementmodal',
    templateUrl: './opscviewstatementmodal.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})


export class OPSCViewStatementModal extends BaseComponent {


    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onSuccessfulCycle') onSuccessfulCycle = new EventEmitter<any>();


    @Input("windoFlag") windoFlag: any;
    @Input('mode') mode: any;

    @Input("statement_entity") statement_entity: any;

    private opscUpdateCheck: any;
    private checkeditmode: any = "a";
    private checkeditmodedescription: any = " -- Add Mode";

    private bdeleteEnabled: any = false;
    private selectedCheckkey: any;

    //sajib
    private negativeType: Array<{ itemValue: number, itemData: string }> = [{ itemData: " ", itemValue: 0 }, { itemData: "Unrecouped", itemValue: 1 }, { itemData: "Overpaid", itemValue: 2 }, { itemData: "Receivable", itemValue: 3 }];

    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private opscCheckResult: any[];
    private opscCheckData: GridDataResult;
    private opscCheckState: State = { skip: this.state.skip, take: this.state.take };
    private localVariables: LocalVariables;
    private opscTransactionResult: any[];
    private opscTransactionData: GridDataResult;
    private opscTransactiontate: State = { skip: this.state.skip, take: this.state.take };
    private opscCheckConfig = this.cloneGridConfig();
    private opscTransactionConfig = this.cloneGridConfig();
    private myStartEntity: Entity;
    private myTestEntity: any;

    public toggleSearchPanel: boolean = true;

    private fetchDetailEntity: FetchDetailEntity;

    private bCanForward = false;

    private bCanCycle = false;

    private bCanSave = false;

    private sCanForwardDisabled: string = "disabled";

    private bShowForwardDialog: boolean = false;

    private isOpenedAddCheckDlg: boolean = false;

    private bHasChanged: boolean = false;


    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public fservice: FlyOffSearchService, private zone: NgZone, private globalProdSearch: GlobalProdSearch) {

        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);

        this.isLoading = true;

        this.entity = new Entity();

        this.myStartEntity = new Entity();

        this.autoDataSource = new AutoDataSource();

        this.localVariables = new LocalVariables();

        this.searchModel = new Entity();

        this.searchModel.STARTDATE = "";
        this.searchModel.ENDDATE = "";

        this.localVariables.dualDataSourceProductTypes = new Array<ItemData>();
        this.localVariables.dualDataSourceSelectedProductTypes = new Array<ItemData>();
        this.localVariables.initialSelectedDataSource = new Array<ItemData>();
        this.localVariables.initialleftDataSource = new Array<ItemData>();

        this.localVariables.dualDataSourceLevels = new Array<ItemData>();
        this.localVariables.dualDataSourceLevelsSelected = new Array<ItemData>();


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


    public viewSpecsTab() {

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


        let thiselement = <any>document.getElementById("viewspecbutton");

        console.log("thiselement");
        console.log(thiselement);

        let topelement = <any>document.getElementById("ViewSpecification");

        console.log("topelement");
        console.log(topelement);

        topelement.style.display = "block";

        document.getElementById("viewspecbutton").className = document.getElementById("viewspecbutton").className.replace(" active", "");

        document.getElementById("viewspecbutton").className += " active";


    }



    public showChecksTab() {

        console.log("hideAllTabsShowIndex: index");

        let thiselement = <any>document.getElementById("viewcheckbutton");

        console.log("thiselement");
        console.log(thiselement);

        let topelement = <any>document.getElementById("ViewChecks");

        console.log("topelement");
        console.log(topelement);

        topelement.style.display = "block";

        document.getElementById("viewcheckbutton").className = document.getElementById("viewcheckbutton").className.replace(" active", "");

        document.getElementById("viewcheckbutton").className += " active";

        this.bdeleteEnabled = false;

    }

    private onclickSaveCheckSuccess(message) {

        this.isLoading = true;


        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {

                setTimeout(() => {

                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);

                }, 1000);






                this.hideAllTabsShowIndex(4);
                this.showChecksTab();

            }

        }
        if (message.status) {

            this.isOpenedAddCheckDlg = false;

            setTimeout(() => {

                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);

            }, 1000);


            this.hideAllTabsShowIndex(4);
            this.showChecksTab();


        }

        this.fetchDetailEntity = new FetchDetailEntity();


        this.fetchDetailEntity.CONTRACTID = this.entity.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = this.entity.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = this.entity.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = this.entity.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = this.entity.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = this.entity.statemenT_DAY_ID;
        this.fetchDetailEntity.FREE_FORM_CONTRACT_ID = this.entity.freE_FORM_CONTRACT_ID;
        this.fetchDetailEntity.FREEFORMSTATEMENTID = this.entity.freeformstatementid;


        console.log("about to do a search")


        this.entity = this.statement_entity;

        this.entity = this.service.SearchDataForDetail(this.fetchDetailEntity, "OPSCStatementQueue").subscribe(

            result => {

                //console.log(result.json().entity);

                this.entity = result.json().entity;

                this.postSelectedRecord();


                this.hideAllTabsShowIndex(4);
                this.showChecksTab();


                this.isLoading = false;



            });




    }

    //sajib
    private onNegativeTypeChange(value) {

        //this.entity.NEGATIVETYPE = this.getItemDataFromContainer(this.negativeType, value);
        this.entity.NEGATIVETYPE = value;
    }

    private onPaymentTypeChange(value) {
        this.entity.PAYMENTTYPE = value;
    }

    private displayAddCheckDialog() {

        this.isOpenedAddCheckDlg = true;

    }

    private closeAddCheckDlg() {

        this.isOpenedAddCheckDlg = false;

    }

    public ngAfterViewInit() {


        /*

        let duallist = document.getElementsByTagName("dual-list");
        let i = 0;
        let i1 = 0;

        console.log("the list");
        console.log(duallist.length);
        
        for (i = 0; i < duallist.length; i++) {

            let duall1ist = <any>duallist[i];

            let duallistpicker = duall1ist.getElementsByClassName("tabcontent");
        }
        

        alert("bozo2");

        duallist.className += " height: 100px !important;";

        duallist.style.display = "none";

        //duallist.setAttribute("height", "100px");

        duallist.style.display = "block";

        //console.log(duallist.outerHTML);

        */
    }

    public hideSearchPanel() {
        this.toggleSearchPanel = false;
        //let searchPanel = <any>document.getElementById("mySearchPannel");
        //searchPanel.style.display = "none";
    }

    public showSearchPanel() {
        this.toggleSearchPanel = true;
        //let searchPanel = <any>document.getElementById("mySearchPannel");
        //searchPanel.style.display = "block";
    }

    public performSearch() {


        let resultdiv = <any>document.getElementById("resultsgridrow");

        resultdiv.style.display = "block";


        let levelschosen: string = "";
        let producttype: string = "";

        let mystartdate: string

        try {

            mystartdate = this.datePipe.transform(this.localVariables.STARTDATE, 'MM/dd/yyy');
        }
        catch (Error) {
            let bozo = Error.message;
        }

        let myenddate: string;

        try {
            myenddate = this.datePipe.transform(this.localVariables.ENDDATE, 'MM/dd/yyy');
        }
        catch (Error) { let bozo = Error.message; }


        this.searchModel.STARTDATE = mystartdate;

        this.searchModel.ENDDATE = myenddate;



        console.log("Start Date:");
        console.log(this.searchModel.STARTDATE);
        console.log("End Date:");
        console.log(this.searchModel.ENDDATE);



        for (var _i = 0; _i < this.localVariables.dualDataSourceLevelsSelected.length; _i++) {
            let mitemdata = new ItemData();

            mitemdata = this.localVariables.dualDataSourceLevelsSelected[_i];

            if (_i == 0) {
                levelschosen = mitemdata.itemValue.toString();
            }
            else {
                levelschosen += "," + mitemdata.itemValue.toString();
            }

        }

        this.searchModel.STMTLVL = levelschosen;

        console.log("Levels Selected:");

        console.log(levelschosen);


        for (var _i = 0; _i < this.localVariables.dualDataSourceSelectedProductTypes.length; _i++) {

            let mitemdata = new ItemData();

            mitemdata = this.localVariables.dualDataSourceSelectedProductTypes[_i];

            if (_i == 0) {
                producttype = mitemdata.itemValue.toString();
            }
            else {
                producttype += "," + mitemdata.itemValue.toString();
            }

        }

        this.searchModel.PRODUCTTYPE = producttype;

        console.log("Product Types:");

        console.log(producttype);

        //console.log("Product Owner");

        //console.log(this.localVariables.ProductOwnerSearch_val);

        //this.searchModel.OWNER = this.localVariables.ProductOwnerSearch_val;

        console.log("Manager Assignment");

        console.log(this.localVariables.FilterManagerAssignment_val);

        this.searchModel.MGR = this.localVariables.FilterManagerAssignment_val;

        console.log("Preparation Assignment");

        console.log(this.localVariables.FilterPreparationAssignment_val);

        this.searchModel.PREP = this.localVariables.FilterPreparationAssignment_val;

        console.log("Current Assignment");

        console.log(this.localVariables.FilterCurrentAssignment_val);

        this.searchModel.CURR = this.localVariables.FilterCurrentAssignment_val;

        this.hideSearchPanel();

        //poulate the detailed search model;

        let savedStatementQueueSearch = new statementQueueSearch();
        savedStatementQueueSearch.STARTDATE = mystartdate;
        savedStatementQueueSearch.ENDDATE = myenddate;
        savedStatementQueueSearch.dualDataSourceLevels = this.localVariables.dualDataSourceLevels;
        savedStatementQueueSearch.dualDataSourceLevelsSelected = this.localVariables.dualDataSourceLevelsSelected;
        savedStatementQueueSearch.dualDataSourceSelectedProductTypes = this.localVariables.dualDataSourceSelectedProductTypes;
        savedStatementQueueSearch.dualDataSourceProductTypes = this.localVariables.dualDataSourceProductTypes;
        //savedStatementQueueSearch.ProductOwnerSearch_val = this.localVariables.ProductOwnerSearch_val;
        savedStatementQueueSearch.FilterManagerAssignment_val = this.localVariables.FilterManagerAssignment_val;
        savedStatementQueueSearch.FilterPreparationAssignment_val = this.localVariables.FilterPreparationAssignment_val;
        savedStatementQueueSearch.FilterCurrentAssignment_val = this.localVariables.FilterCurrentAssignment_val;
        savedStatementQueueSearch.opscLevels = this.localVariables.opscLevels;
        savedStatementQueueSearch.opscUsers = this.localVariables.opscUsers;
        //savedStatementQueueSearch.productOwners = this.localVariables.productOwners;

        //savedStatementQueueSearch.ProductOwnerSearch = this.localVariables.ProductOwnerSearch;
        savedStatementQueueSearch.FilterManagerAssignment = this.localVariables.FilterManagerAssignment;
        savedStatementQueueSearch.FilterPreparationAssignment = this.localVariables.FilterPreparationAssignment;
        savedStatementQueueSearch.FilterCurrentAssignment = this.localVariables.FilterCurrentAssignment;



        //save the thing into the browser local storage
        if (localStorage.getItem("savedStatementQueueSearch")) {
            localStorage.removeItem("savedStatementQueueSearch");
            localStorage.setItem("savedStatementQueueSearch", JSON.stringify(savedStatementQueueSearch));
        }
        else {
            localStorage.setItem("savedStatementQueueSearch", JSON.stringify(savedStatementQueueSearch));
        }


        this.getGridData(this.searchModel);

    }

    private onCurrentAssignmentFilterChange(value) {
        this.localVariables.FilterCurrentAssignment_val = value;
        this.localVariables.FilterCurrentAssignment = this.getItemDataFromContainer(this.localVariables.opscUsers, value);
    }

    private onPreparationFilterChange(value) {
        this.localVariables.FilterPreparationAssignment_val = value;
        this.localVariables.FilterPreparationAssignment = this.getItemDataFromContainer(this.localVariables.opscUsers, value);
    }

    private onManagerFilterChange(value) {
        this.localVariables.FilterManagerAssignment_val = value;
        this.localVariables.FilterManagerAssignment = this.getItemDataFromContainer(this.localVariables.opscUsers, value);
    }

    //private onOwnerFilterChange(value) {
    //    this.localVariables.ProductOwnerSearch_val = value;
    //    this.localVariables.ProductOwnerSearch = this.getItemDataFromContainer(this.localVariables.productOwners, value);
    //}


    public filterChange(filter: any): void {

        this.localVariables.opscUsers_s.filter((s) => s.toLowerCase().indexOf(filter.toLowerCase()) !== -1);
    }


    public switchTab(evt, tabname) {

        //alert(tabname);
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

    }

    private reshowGridonReturn() {

        try {
            //am here
            let resultdiv = <any>document.getElementById("resultsgridrow");

            resultdiv.style.display = "block";

            let returnbutton = <any>document.body.querySelector(".p-btn-return");

            returnbutton.removeEventListener("click", this.reshowGridonReturn);
        }
        catch (Error) { let bozo = Error.message; }



    }

    public postSelectedRecord() {

        console.log("postSelectedRecord");


        this.localVariables = new LocalVariables();

        this.localVariables.DUEDATE = this.ConvertToDateFormat(this.entity.duedate);

        try {
            if (this.entity.maileddate.length > 0) {
                this.localVariables.MAILEDDATE = this.ConvertToDateFormat(this.entity.maileddate);
            }
            else {
                this.localVariables.MAILEDDATE = undefined;
            }
        }
        catch (Error) {

            this.localVariables.MAILEDDATE = undefined;

            let bozo = Error.message;
            console.log("error in postSelectedRecord()");
            console.log(bozo);
        }

        this.localVariables.PERIODEND = this.ConvertToDateFormat(this.entity.periodend);

        this.opscCheckResult = this.entity.opscChecks;

        try {
            this.opscCheckData = { data: this.opscCheckResult, total: this.opscCheckResult.length };
        }
        catch (Error) {
            let bozo = Error.message;
            console.log("error in postSelectedRecord()");
            console.log(bozo);
        }

        this.opscCheckConfig.height = 140;



        this.opscTransactionResult = this.entity.opscStatementTransactions;

        try {

            this.localVariables.NEGATIVETYPE_s = this.getItemDataFromContainer(this.negativeType, this.entity.negativetype);

        }
        catch (Error) {
            let bozo = Error.message;
            console.log("error in postSelectedRecord()");
            console.log(bozo);
        }


        try {
            this.opscTransactionData = { data: this.opscTransactionResult, total: this.opscTransactionResult.length };
        }
        catch (Error) {
            let bozo = Error.message;
            console.log("error in postSelectedRecord()");
            console.log(bozo);
        }


        this.opscTransactionConfig.height = 140;

        this.myStartEntity.STATEMENTKEY = "0";

        this.PopDropDownDataForSearch();

        try {

            this.localVariables.paymentType_s = this.getItemDataFromContainer(this.localVariables.opscPaymentTypes, this.entity.paymenttype);
        }
        catch (Error) {
            let bozo = Error.message;
            console.log("error in postSelectedRecord()");
            console.log(bozo);
        }

        console.log("within postSelectedRecord");
        console.log("this.entity");
        console.log(this.entity);

        this.bCanForward = JSON.parse(this.entity.canforward);
        this.bCanCycle = JSON.parse(this.entity.cancycle);
        this.bCanSave = JSON.parse(this.entity.cansave);

        console.log("this.entity.canforward");
        console.log(this.entity.canforward);

        console.log("this.entity.cancycle");
        console.log(this.entity.cancycle);

        console.log("this.bCanForward");
        console.log(this.bCanForward);

        console.log("this.bCanCycle");
        console.log(this.bCanCycle);

        this.isLoading = false;



    }

    private cycleStatement() {

        this.entity.updateflag = "cs";
        this.entity.flag = 1;

        this.controllerName = "OPSCStatementQueue";

        console.log("about to save");

        this.isLoading = true;


        try {


            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {

                    console.log("succeeded in the save about to emit");
                    this.onclickCancel.emit();
                    this.bCanCycle = false;
                    this.isLoading = false;


                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);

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


    private isValidDate(date) {
        return date && Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date);
    }



    private onStatementDueDateChange(value) {

        // alert("bozo");

        try {


            console.log("onDueDateChange(value)");

            if (!this.isValidDate(value) && !(value > (new Date("01/01/1901")))) {
                console.log(value);
                console.log("is not a valid date");
                return;
            }
            else {
                console.log(value);
            }



            if (!(value > (new Date("01/01/1901")))) {

                console.log("Date is less than: 01/01/1901");
                return;

            }


        }
        catch (Error) {

            let bozo = Error.message;
            console.log("error in onDueDateChange(value)");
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

            this.entity.duedate = new Date(value);

            console.log("this.entity.duedate");

            this.bHasChanged = true;


        }








    }





    private onMailedDateChange(value) {

        try {


            console.log("onMailedDateChange(value)");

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


            }


        }
        catch (Error) {

            let bozo = Error.message;
            console.log("error in onMailedDateChange(value)");
            console.log(bozo);
            return;
        }



        if (!(value > (new Date("01/01/1901")))) {

            console.log("Date is less than: 01/01/1901");

        }
        else {


            console.log("VALUE IS GREATER THAN: 01/01/1901");

            console.log(value);

            this.entity.maileddate = new Date(value);

            console.log("this.entity.maileddate");
            console.log(this.entity.maileddate);

            this.bHasChanged = true;

        }





    }

    private onStatementDateChange(value) {


        try {


            console.log("onStatementDateChange(value)");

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
            console.log("error in onDueDateChange(value)");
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

            this.entity.periodend = new Date(value);

            console.log("this.localVariables.AddReleaseDate");

            this.bHasChanged = true;


        }





    }



    private onGrossAmtChange(value) {
        console.log("onGrossAmtChange(value)");

        this.bHasChanged = true;

        console.log("this.bHasChanged");
        console.log(this.bHasChanged);

    }


    private showForwardDialog() {

        console.log("about to do the update");

        let bhasDollars: boolean = (parseInt(this.entity.grossamount) > 0);
        let bZeroDollars: boolean = (!(parseInt(this.entity.grossamount) > 0));
        let bShowAnyway: boolean = false;

        if (this.entity.maileddate !== undefined && this.entity.maileddate != null) {
            if (this.entity.maileddate.length > 0) {
                let comparermailed: Date = new Date(this.entity.maileddate);
                let comparerdue: Date = new Date(this.entity.duedate);

                //Commenting as a part of PRS-583 where mailed date can be before due date
                //if (comparermailed < comparerdue) {
                //    this.showMessage("The mailed date cannot be before the due date.", "Mailed date before due date.");
                //    return false;
                //}
            }
        }

        let sZeroDollarMessage: string = "This statement has a zero dollar amount.  Are you sure you want to forward it?";

        let sHasChanged: string = "This statement has been modified, are you sure you want to save it as part of forwarding?";

        let sCombinedMessage: string = "";

        if (bZeroDollars) {
            sCombinedMessage = sZeroDollarMessage;
        }

        if (this.bHasChanged && bZeroDollars) {
            sCombinedMessage = sZeroDollarMessage + "\r\n" + sHasChanged;
        }

        if (this.bHasChanged) {

            sCombinedMessage = sHasChanged;

        }

        let bConfirmation: boolean = false;

        console.log("bZeroDollars");
        console.log(bZeroDollars);

        console.log("this.bHasChanged");
        console.log(this.bHasChanged);

        console.log("sCombinedMessage");
        console.log(sCombinedMessage);


        if (bZeroDollars || this.bHasChanged) {

            this.showConfirmation(sCombinedMessage).subscribe(result => {
                this.confirmResult = result;

                bConfirmation = this.confirmResult.value;

                if (this.confirmResult.value) {

                    this.saveStatement();
                    bShowAnyway = true;

                    this.bShowForwardDialog = true;
                    this.isLoading = false;

                }
                else {

                    this.isLoading = false;
                    this.bShowForwardDialog = false;

                }
            });
        }
        else {
            this.isLoading = false;
            this.bShowForwardDialog = true;
            return;
        }


        if (bConfirmation) {
            this.saveStatement();
            console.log("bConfirmation");
            console.log(bConfirmation);
        }
        else {
            console.log("bConfirmation ");
            console.log(bConfirmation);
        }



    }

    private onDoubleClickCheckRow(value) {
        this.isLoading = true;

        this.statement_entity.opscUpdateCheck.checkkey = value.dataItem.checkkey;

        this.statement_entity.opscUpdateCheck.freeformstatementid = this.statement_entity.freeformstatementid;
        this.statement_entity.opscUpdateCheck.pariS_CONTRACT_ID = this.statement_entity.pariS_CONTRACT_ID;
        this.statement_entity.opscUpdateCheck.payeE_ID = this.statement_entity.payeE_ID;
        this.statement_entity.opscUpdateCheck.statemenT_DAY_ID = this.statement_entity.statemenT_DAY_ID;

        console.log("we are here");

        this.opscUpdateCheck = this.service.SearchDataForDetail(this.statement_entity.opscUpdateCheck, "OPSCCheck").subscribe(

            result => {

                console.log(result.json().entity);

                this.entity.opscUpdateCheck = result.json().entity;
                this.checkeditmode = "e";
                this.checkeditmodedescription = " -- Edit Mode";
                this.isOpenedAddCheckDlg = true;

                console.log("completed the fetch");
                console.log("this.statement_entity.opscUpdateCheck");
                console.log(this.statement_entity.opscUpdateCheck);

                this.isLoading = false;

            });

    }

    private onClickCheckRow(value) {

        this.selectedCheckkey = value.dataItem.checkkey;
        this.bdeleteEnabled = true;

        console.log("mybozo");

    }

    private deleteCheck() {

        let deleteCheck: boolean = false;
        let bConfirmation: boolean = false;

        try {

            this.showConfirmation("Are you sure you want to delete this check?").subscribe(result => {

                this.confirmResult = result;

                bConfirmation = this.confirmResult.value;

                if (this.confirmResult.value) {

                    this.isLoading = true;

                    this.entity.flag = 1;
                    this.entity.updateflag = "dc"; // delete check

                    this.entity.opscUpdateCheck.checkkey = this.selectedCheckkey;



                    this.service.InsertUpdateData(this.entity, "OPSCStatementQueue").subscribe(result => {
                        this.message = result.json();
                        if (this.message.status) {


                            setTimeout(() => {
                                this.showToastrMessage("Successfully Deleted Check", '', ToasterType.Success);
                            }, 1000);

                            this.reloadStatementRecord();

                        }
                        else {

                            setTimeout(() => {
                                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error);
                            }, 1000);
                            this.isLoading = false;
                        }



                    },
                        function (error) { this.isLoading = false; });



                }
                else {

                    this.isLoading = false;
                    //this.bShowForwardDialog = false;

                }

            }
                ,
                function (error) { this.isLoading = false; });
        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }


    }

    private reloadStatementRecord() {


        this.fetchDetailEntity = new FetchDetailEntity();


        this.fetchDetailEntity.CONTRACTID = this.entity.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = this.entity.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = this.entity.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = this.entity.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = this.entity.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = this.entity.statemenT_DAY_ID;
        this.fetchDetailEntity.FREE_FORM_CONTRACT_ID = this.entity.freE_FORM_CONTRACT_ID;
        this.fetchDetailEntity.FREEFORMSTATEMENTID = this.entity.freeformstatementid;


        console.log("about to do a search")


        this.entity = this.statement_entity;

        this.entity = this.service.SearchDataForDetail(this.fetchDetailEntity, "OPSCStatementQueue").subscribe(

            result => {

                //console.log(result.json().entity);

                this.entity = result.json().entity;

                this.postSelectedRecord();


                this.hideAllTabsShowIndex(4);
                this.showChecksTab();


                this.isLoading = false;



            });




    }

    private doDeleteCheck() {

        let mybozo: any;

    }

    private saveStatementStandAlone() {


        try {

            this.isLoading = true;

            this.statement_entity.flag = 1;
            this.statement_entity.updateflag = "us"; // update statement

            console.log("about to do the update");

            console.log("this.controllerName = OPSCStatementQueue");

            console.log("Unwind the item");

            console.log(this.statement_entity);

            this.entity.flag = 1;
            this.entity.updateflag = "us"; // update statement


            this.service.InsertUpdateData(this.entity, "OPSCStatementQueue").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    setTimeout(() => {
                        this.showToastrMessage("Successfully Updated Statement", '', ToasterType.Success);
                    }, 1000);

                    this.isLoading = false;

                    this.onclickCancel.emit();

                }
                else {

                    setTimeout(() => {
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error);
                    }, 1000);
                    this.isLoading = false;
                }



            },
                function (error) { this.isLoading = false; });


        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }





    }

    private deleteStatement() {


        try {

            this.isLoading = true;

            this.statement_entity.flag = 1;
            this.statement_entity.updateflag = "dl"; // delete statement

            console.log("about to do the delete");

            console.log("this.controllerName = OPSCStatementQueue");

            console.log("Unwind the item");

            console.log(this.statement_entity);

            this.entity.flag = 1;
            this.entity.updateflag = "dl"; // delete statement


            this.service.InsertUpdateData(this.entity, "OPSCStatementQueue").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {

                    this.onclickCancel.emit();
                    this.isLoading = true;
                    setTimeout(() => {
                        this.showToastrMessage("Successfully Deleted Statement", '', ToasterType.Success);
                    }, 1000);


                }
                else {

                    setTimeout(() => {
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error);
                    }, 1000);
                    this.isLoading = false;
                }



            },
                function (error) { this.isLoading = false; });


        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }





    }


    private saveStatement() {


        try {

            this.isLoading = true;

            this.statement_entity.flag = 1;
            this.statement_entity.updateflag = "us"; // update statement

            console.log("about to do the update");

            console.log("this.controllerName = OPSCStatementQueue");

            console.log("Unwind the item");

            console.log(this.statement_entity);

            this.entity.flag = 1;
            this.entity.updateflag = "us"; // update statement

            this.service.InsertUpdateData(this.entity, "OPSCStatementQueue").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {                   

                    setTimeout(() => {
                        this.showToastrMessage("Successfully Updated Statement", '', ToasterType.Success);
                    }, 1000);

                    this.bShowForwardDialog = true;

                    this.isLoading = false;
                }
                else {

                    setTimeout(() => {
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error);
                    }, 1000);
                    this.isLoading = false;
                }


            },
                function (error) { this.isLoading = false; });

        }
        catch (Error) {

            let bozo = Error.message;

            console.log(bozo);

        }





    }

    private closeDlg() {

        this.bShowForwardDialog = false;
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }


    private handleGridRowSelect(e) {

        this.fetchDetailEntity = new FetchDetailEntity();


        this.fetchDetailEntity.CONTRACTID = e.dataItem.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = e.dataItem.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = e.dataItem.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = e.dataItem.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = e.dataItem.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = e.dataItem.statemenT_DAY_ID;
        this.fetchDetailEntity.FREE_FORM_CONTRACT_ID = e.dataItem.freE_FORM_CONTRACT_ID;
        this.fetchDetailEntity.FREEFORMSTATEMENTID = e.dataItem.freeformstatementid;


        this.getGridSelectedRecord(this.fetchDetailEntity);

        //this.getGridSelectedRecord({ statementkey: e.dataItem.statementkey });

        this.ChangePanSizeToMin();


    }

    private onClearStartDate() {

        this.localVariables.STARTDATE = undefined;

    }

    private onClearEndDate() {

        this.localVariables.ENDDATE = undefined;

    }

    private onToDateChange(value) {

        this.localVariables.ENDDATE = value;

    }

    private onStartDateChange(value) {

        this.localVariables.STARTDATE = value;

    }

    private getDataBasedonItem(LItems: Array<ItemData>, key: string): string {
        let sreturn = "";

        for (var _i = 0; _i < LItems.length; _i++) {
            let mitemdata = new ItemData();

            mitemdata.itemData = LItems[_i].itemData;

            mitemdata.itemValue = LItems[_i].itemValue;

            if (mitemdata.itemValue.toString().toLowerCase() == key.toLowerCase()) {

                sreturn = mitemdata.itemData.toString();
            }

        }

        return sreturn;

    }

    private onForwardStatementSuccess(message) {


        this.isLoading = true;


        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                this.bShowForwardDialog = false;
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);


            }
            else {

            }

        }
        if (message.status) {

            this.bShowForwardDialog = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);


        }



        this.fetchDetailEntity = new FetchDetailEntity();


        this.fetchDetailEntity.CONTRACTID = this.entity.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = this.entity.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = this.entity.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = this.entity.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = this.entity.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = this.entity.statemenT_DAY_ID;
        this.fetchDetailEntity.FREE_FORM_CONTRACT_ID = this.entity.freE_FORM_CONTRACT_ID;
        this.fetchDetailEntity.FREEFORMSTATEMENTID = this.entity.freeformstatementid;


        console.log("about to do a search")


        this.entity = this.statement_entity;

        this.entity = this.service.SearchDataForDetail(this.fetchDetailEntity, "OPSCStatementQueue").subscribe(

            result => {

                //console.log(result.json().entity);

                this.entity = result.json().entity;

                this.postSelectedRecord();


                this.viewSpecsTab();


                this.isLoading = false;



            });





    }




    ngOnInit() {

        console.log("Within the View OPSC Statement Component Section");

        console.log("this.statement_entity");

        console.log(this.statement_entity);;

        console.log("mode");

        console.log(this.mode);

        this.splitHeight = 360;

        this.opscTransactionConfig.height = 135;

        this.opscCheckConfig.height = 135;

        this.entity = this.statement_entity;

        this.postSelectedRecord();


    }

    public PopDropDownDataForSearchFromSavedSearch() {
        let savedStatementQueueSearch = JSON.parse(localStorage.getItem("savedStatementQueueSearch"));

        console.log("SAVED VALUES");
        console.log(savedStatementQueueSearch);

        this.localVariables.opscUsers = savedStatementQueueSearch.opscUsers;
        this.localVariables.opscLevels = savedStatementQueueSearch.opscLevels;
        this.localVariables.dualDataSourceLevels = savedStatementQueueSearch.dualDataSourceLevels;
        this.localVariables.dualDataSourceLevelsSelected = savedStatementQueueSearch.dualDataSourceLevelsSelected;
        this.localVariables.dualDataSourceProductTypes = savedStatementQueueSearch.dualDataSourceProductTypes;
        this.localVariables.dualDataSourceSelectedProductTypes = savedStatementQueueSearch.dualDataSourceSelectedProductTypes;

        //this.localVariables.productOwners = savedStatementQueueSearch.productOwners;

        //this.localVariables.ProductOwnerSearch = savedStatementQueueSearch.ProductOwnerSearch;
        this.localVariables.FilterManagerAssignment = savedStatementQueueSearch.FilterManagerAssignment;
        this.localVariables.FilterPreparationAssignment = savedStatementQueueSearch.FilterPreparationAssignment;
        this.localVariables.FilterCurrentAssignment = savedStatementQueueSearch.FilterCurrentAssignment;

        //this.localVariables.ProductOwnerSearch_val = savedStatementQueueSearch.ProductOwnerSearch_val;
        this.localVariables.FilterManagerAssignment_val = savedStatementQueueSearch.FilterManagerAssignment_val;
        this.localVariables.FilterPreparationAssignment_val = savedStatementQueueSearch.FilterPreparationAssignment_val;
        this.localVariables.FilterCurrentAssignment_val = savedStatementQueueSearch.FilterCurrentAssignment_val;

        this.searchModel.STARTDATE = savedStatementQueueSearch.STARTDATE;
        this.searchModel.ENDDATE = savedStatementQueueSearch.ENDDATE;


        try {

            this.localVariables.STARTDATE = this.ConvertToDateFormat(savedStatementQueueSearch.STARTDATE);
        }
        catch (Error) {

            let bozo = Error.message;

            console.log("fromDate.value");

            console.log(bozo);

        }


        try {

            this.localVariables.ENDDATE = this.ConvertToDateFormat(savedStatementQueueSearch.ENDDATE);
        }
        catch (Error) {

            let bozo = Error.message;

            console.log("toDate.value");

            console.log(bozo);

        }


    }


    public PopDropDownDataForSearch() {

        this.myTestEntity = this.entity;

        this.localVariables.opscUsers = new Array<ItemData>();

        this.localVariables.opscUsers_s = new Array<string>();

        for (var _i = 0; _i < this.myTestEntity.opscusers.length; _i++) {


            var mitemData = new ItemData();

            try {

                let lastfirstfull = this.myTestEntity.opscusers[_i].lastname.toString().trim() + ", " + this.myTestEntity.opscusers[_i].firstname.toString().trim();

                mitemData.itemData = lastfirstfull;

                mitemData.itemValue = this.myTestEntity.opscusers[_i].eid;

                this.localVariables.opscUsers.push(mitemData);

            }
            catch (Error) {

                let bozo = Error.message;
                console.log("error in popdropdowndataforsearch");
                console.log(bozo);
                console.log("position");
                console.log(_i);

            }

        }

        //this.localVariables.ProductOwnerSearch = "";
        this.localVariables.FilterManagerAssignment = "";
        this.localVariables.FilterPreparationAssignment = "";
        this.localVariables.FilterCurrentAssignment = "";

        //this.localVariables.ProductOwnerSearch_val = "";
        this.localVariables.FilterManagerAssignment_val = "";
        this.localVariables.FilterPreparationAssignment_val = "";
        this.localVariables.FilterCurrentAssignment_val = "";

        //this.localVariables.productOwners = new Array<ItemData>();

        //for (var _i = 0; _i < this.myTestEntity.productowners.length; _i++) {

        //    var mitemData = new ItemData();

        //    mitemData.itemData = this.myTestEntity.productowners[_i].owner;

        //    mitemData.itemValue = this.myTestEntity.productowners[_i].owner;

        //    //this.localVariables.productOwners.push(mitemData);
        //}



        this.localVariables.opscLevels = new Array<ItemData>();

        for (var _i = 0; _i < this.myTestEntity.opsclevels.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.myTestEntity.opsclevels[_i].description;

            mitemData.itemValue = this.myTestEntity.opsclevels[_i].stmtlevel;

            this.localVariables.opscLevels.push(mitemData);
        }

        this.localVariables.productTypes = new Array<ItemData>();

        for (var _i = 0; _i < this.myTestEntity.producttypes.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.myTestEntity.producttypes[_i].producttypes;

            mitemData.itemValue = this.myTestEntity.producttypes[_i].producttypes;

            this.localVariables.productTypes.push(mitemData);
        }

        this.localVariables.dualDataSourceProductTypes = new Array<ItemData>();
        this.localVariables.dualDataSourceSelectedProductTypes = new Array<ItemData>();

        for (var _i = 0; _i < this.myTestEntity.producttypes.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.myTestEntity.producttypes[_i].producttype;

            mitemData.itemValue = this.myTestEntity.producttypes[_i].producttype;

            this.localVariables.dualDataSourceProductTypes.push(mitemData);
        }

        this.localVariables.dualDataSourceLevels = new Array<ItemData>();
        this.localVariables.dualDataSourceLevelsSelected = new Array<ItemData>();


        for (var _i = 0; _i < this.myTestEntity.opsclevels.length; _i++) {

            var mitemData = new ItemData();

            mitemData.itemData = this.myTestEntity.opsclevels[_i].description;

            mitemData.itemValue = this.myTestEntity.opsclevels[_i].stmtlevel;

            this.localVariables.dualDataSourceLevels.push(mitemData);
        }

        this.localVariables.opscPaymentTypes = new Array<ItemData>();
        for (var _i = 0; _i < this.myTestEntity.opscpaymenttypes.length; _i++) {
            var mitemData = new ItemData();
            mitemData.itemData = this.myTestEntity.opscpaymenttypes[_i].paytypedesc;
            mitemData.itemValue = this.myTestEntity.opscpaymenttypes[_i].paymenttype;
            this.localVariables.opscPaymentTypes.push(mitemData);
        }

        console.log("showing product types");
        console.log(this.localVariables.dualDataSourceProductTypes);

    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(70);
        });
    }

    GridModel = [

        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'contractid', title: 'contractid', width: 40, filterable: true, hidden: true },
        { field: 'status', title: 'Status', width: 75, filterable: true, hidden: true },
        { field: 'periodend', title: 'Period End', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'duedate', title: 'Due Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'cycle', title: 'Cycle', width: 70, filterable: true },
        { field: 'productname', title: 'Product Name', width: 300, filterable: true },
        { field: 'productno', title: 'Product No', width: 200, filterable: true },
        { field: 'partid', title: 'Part ID', width: 250, filterable: true },
        { field: 'grossamount', title: 'Gross Amount', width: 120, filterable: false, format: "{0:$#,##0;($#,##0)}", alignment: 'text-right' },
        { field: 'negativetype', title: 'Negative Type', width: 90, filterable: true },
        //{ field: 'priority', title: 'Priority', width: 88, filterable: true },
        { field: 'parttype', title: 'Part Type', width: 88, filterable: true },
        { field: 'stmttype', title: 'Stmt Type', width: 88, filterable: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true },
        { field: 'stmtlvl', title: 'Stmt Level', width: 90, filterable: true },
        { field: 'owner', title: 'Owner', width: 70, filterable: true },
        { field: 'producttype', title: 'Product Type', width: 100, filterable: true },
        { field: 'offschedreason', title: 'Off Sched Reason', width: 120, filterable: true },
        //{ field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}" },
        { field: 'payee', title: 'Payee', width: 300, filterable: true },
        { field: 'paytypedesc', title: 'Pay Type', width: 120, filterable: true },
        { field: 'cbspendingdate', title: 'cbspendingdate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'receivabledate', title: 'receivabledate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'maileddate', title: 'maileddate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'checkdate', title: 'checkdate', width: 40, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}", hidden: true },
        { field: 'checknumber', title: 'checknumber', width: 40, filterable: true, format: "{0:c}", hidden: true },
        { field: 'checkamount', title: 'checkamount', width: 40, filterable: true, format: "{0:c}", hidden: true },
        { field: 'notes', title: 'notes', width: 40, filterable: true, hidden: true }


    ]

    public GridModelChecks = [

        { field: 'checkkey', title: 'checkkey', width: 40, filterable: true, hidden: true },
        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'checknumber', title: 'Check #', width: 120, filterable: true },
        { field: 'checkdate', title: 'Date', width: 120, filterable: true, format: "{0:MM/dd/yyyy}" },
        { field: 'checkamount', title: 'Amount', width: 120, filterable: false, format: "{0:c}" },
        { field: 'segcheckkey', title: 'segcheckkey', width: 40, filterable: true, hidden: true },
        { field: 'segstmtkey', title: 'segstmtkey', width: 40, filterable: true, hidden: true }

    ]

    public GridModelTransactions = [

        { field: 'transactionkey', title: 'transactionkey', width: 40, filterable: true, hidden: true },
        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'trandate', title: 'Date', width: 120, filterable: true, format: "{0:MM/dd/yyyy}" },
        { field: 'levelfrom', title: 'From', width: 120, filterable: true, format: "{0:MM/dd/yyyy}" },
        { field: 'levelto', title: 'To', width: 120, filterable: true },
        { field: 'description', title: 'Description', width: 200, filterable: true },
        { field: 'eid', title: 'EID', width: 60, filterable: true }

    ]

}



class Entity {



    IS_PARIS_ONLY: any;
    PARIS_CONTRACT_ID: any;
    PAYEE_ID: any;
    STATEMENT_DAY_ID: any;
    STATEMENTKEY: string;
    CONTRACTID: string;
    STATUS: string;
    PERIODEND: string;
    DUEDATE: string;
    PRODUCTNAME: string;
    PRODUCTNO: string;
    PARTID: string;
    GROSSAMOUNT: string;
    NEGATIVETYPE: string;
    //PRIORITY: string;
    PARTTYPE: string;
    STMTTYPE: string;
    PREP: string;
    MGR: string;
    CURR: string;
    STMTLVL: string;
    OWNER: string;
    PRODUCTTYPE: string;
    CYCLE: string;
    OFFSCHEDREASON: string;
    //FORECAST: string;
    PAYEE: string;
    PAYMENTTYPE: any;
    CBSPENDINGDATE: string;
    RECEIVABLEDATE: string;
    MAILEDDATE: string;
    CHECKDATE: string;
    CHECKNUMBER: string;
    CHECKAMOUNT: string;
    NOTES: string;

}

class AutoDataSource {
    statementList: Array<ItemData>;
}

class statementQueueSearch {

    //ProductOwnerSearch: string;
    FilterManagerAssignment: string;
    FilterPreparationAssignment: string;
    FilterCurrentAssignment: string;

   //ProductOwnerSearch_val: string;
    FilterManagerAssignment_val: string;
    FilterPreparationAssignment_val: string;
    FilterCurrentAssignment_val: string;

    PERIODEND: Date;
    DUEDATE: Date;
    MAILEDDATE: Date;

    STARTDATE: string;
    ENDDATE: string;

    productTypes: Array<ItemData>;
    opscLevels: Array<ItemData>;
    opscUsers: Array<ItemData>;

    //productOwners: Array<ItemData>;

    dualDataSourceProductTypes: Array<ItemData>;
    dualDataSourceSelectedProductTypes: Array<ItemData>;
    initialSelectedDataSource: Array<ItemData>;
    initialleftDataSource: Array<ItemData>;

    dualDataSourceLevels: Array<ItemData>;
    dualDataSourceLevelsSelected: Array<ItemData>;


}

class LocalVariables {

    //ProductOwnerSearch: string;
    FilterManagerAssignment: string;
    FilterPreparationAssignment: string;
    FilterCurrentAssignment: string;

    //ProductOwnerSearch_val: string;
    FilterManagerAssignment_val: string;
    FilterPreparationAssignment_val: string;
    FilterCurrentAssignment_val: string;

    PERIODEND: Date;
    DUEDATE: Date;
    MAILEDDATE: Date;

    STARTDATE: Date;
    ENDDATE: Date;

    NEGATIVETYPE_s: string;
    paymentType_s: string;

    productTypes: Array<ItemData>;
    opscLevels: Array<ItemData>;
    opscUsers: Array<ItemData>;
    opscPaymentTypes: Array<ItemData>;

    opscUsers_s: Array<string>;

    //productOwners: Array<ItemData>;

    dualDataSourceProductTypes: Array<ItemData>;
    dualDataSourceSelectedProductTypes: Array<ItemData>;
    initialSelectedDataSource: Array<ItemData>;
    initialleftDataSource: Array<ItemData>;

    dualDataSourceLevels: Array<ItemData>;
    dualDataSourceLevelsSelected: Array<ItemData>;

}


class FetchDetailEntity {

    IS_PARIS_ONLY: any;
    PAYEE_ID: any;
    GROUP_ID: any;
    PARIS_CONTRACT_ID: any;
    CONTRACTID: any;
    STATEMENTKEY: any;
    STATEMENT_DAY_ID: any;
    FREE_FORM_CONTRACT_ID: any;
    FREEFORMSTATEMENTID: any;

}


