import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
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
    selector: 'opsc-statements',
    templateUrl: './opscstatementqueue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})


export class OPSCStatementQueueComponent extends BaseComponent {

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

    private sCanForwardDisabled: string = "disabled";

    private bShowForwardDialog: boolean = false;

    private isOpenedAddCheckDlg: boolean = false;

    private isOpenViewStatement: boolean = false;
    
    private statement_entity: any;


    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public fservice: FlyOffSearchService, private zone: NgZone, private globalProdSearch: GlobalProdSearch) {

        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);

        this.isLoading = true;

        this.entity = new Entity();

        this.myStartEntity = new Entity();

        this.autoDataSource = new AutoDataSource();

        this.localVariables = new LocalVariables();

        this.searchModel = new Entity();

        this.searchModel.STARTDATE  = "";
        this.searchModel.ENDDATE    = "";

        this.localVariables.dualDataSourceProductTypes          = new Array<ItemData>();
        this.localVariables.dualDataSourceSelectedProductTypes  = new Array<ItemData>();
        this.localVariables.initialSelectedDataSource           = new Array<ItemData>();
        this.localVariables.initialleftDataSource               = new Array<ItemData>();

        this.localVariables.dualDataSourceLevels                = new Array<ItemData>();
        this.localVariables.dualDataSourceLevelsSelected        = new Array<ItemData>();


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

    private emitSuccessfulCycle(message) {

        console.log("emitSuccessfulCycle");


        /*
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
        */

    }



    private closeViewStatementDialog() {


        this.isOpenViewStatement = false;


    }



    private displayAddCheckDialog()
    {
        this.isOpenedAddCheckDlg = true;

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
        //this.searchModel.OWNER = "";
        this.searchModel.ownerListString = this.localVariables.ProductOwnerSearch_val;

        console.log("Product Types:");

        console.log(producttype);

        console.log("Product Owner");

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


        //let int_element= <any>document.getElementById("is_international");

        //console.log("int_element");
        //console.log(int_element);


        //if (int_element.checked) {

        //    this.searchModel.is_international = 1;
        //}
        //else
        //{
        //    this.searchModel.is_international = 0;
        //}

        this.hideSearchPanel();

        //poulate the detailed search model;

        let savedStatementQueueSearch = new statementQueueSearch();
        savedStatementQueueSearch.STARTDATE = mystartdate;
        savedStatementQueueSearch.ENDDATE = myenddate;
        savedStatementQueueSearch.dualDataSourceLevels = this.localVariables.dualDataSourceLevels;
        savedStatementQueueSearch.dualDataSourceLevelsSelected = this.localVariables.dualDataSourceLevelsSelected;
        savedStatementQueueSearch.dualDataSourceSelectedProductTypes = this.localVariables.dualDataSourceSelectedProductTypes;
        savedStatementQueueSearch.dualDataSourceProductTypes = this.localVariables.dualDataSourceProductTypes;
        savedStatementQueueSearch.ProductOwnerSearch_val = this.localVariables.ProductOwnerSearch_val;
        savedStatementQueueSearch.FilterManagerAssignment_val = this.localVariables.FilterManagerAssignment_val;
        savedStatementQueueSearch.FilterPreparationAssignment_val = this.localVariables.FilterPreparationAssignment_val;
        savedStatementQueueSearch.FilterCurrentAssignment_val = this.localVariables.FilterCurrentAssignment_val;
        savedStatementQueueSearch.opscLevels = this.localVariables.opscLevels;
        savedStatementQueueSearch.opscUsers = this.localVariables.opscUsers;
        //savedStatementQueueSearch.productOwners = this.localVariables.productOwners;

        savedStatementQueueSearch.ProductOwnerSearch = this.localVariables.ProductOwnerSearch;
        savedStatementQueueSearch.FilterManagerAssignment = this.localVariables.FilterManagerAssignment;
        savedStatementQueueSearch.FilterPreparationAssignment = this.localVariables.FilterPreparationAssignment;
        savedStatementQueueSearch.FilterCurrentAssignment = this.localVariables.FilterCurrentAssignment;
        //savedStatementQueueSearch.is_international = this.searchModel.is_international;


        //save the thing into the browser local storage
        if (localStorage.getItem("savedStatementQueueSearch")) {

            localStorage.removeItem("savedStatementQueueSearch");
            localStorage.setItem("savedStatementQueueSearch", JSON.stringify(savedStatementQueueSearch));
        }
        else {
            localStorage.setItem("savedStatementQueueSearch", JSON.stringify(savedStatementQueueSearch));
        }


        console.log("this.searchModel");

        console.log(this.searchModel);

        this.getGridData(this.searchModel);

        console.log("this.entity");

        console.log(this.entity);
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

    //PP-130
    public clearCriteria() {

        this.searchModel = new Entity();
        this.searchModel = undefined;
        
        localStorage.removeItem("savedStatementQueueSearch");
        this.onClearStartDate();
        this.onClearEndDate();
        this.onClearProductOwnerSearch();
        this.onClearFilterCurrentAssignment();
        this.onClearFilterManagerAssignment();
        this.onClearFilterPreparationAssignment();

    }

    private onClearProductOwnerSearch() {

        this.searchModel.ownerListSelected = undefined;

    }

    private onClearFilterManagerAssignment() {

        this.localVariables.FilterManagerAssignment = undefined;

    }

    private onClearFilterPreparationAssignment() {

        this.localVariables.FilterPreparationAssignment = undefined;

    }

    private onClearFilterCurrentAssignment() {

        this.localVariables.FilterCurrentAssignment = undefined;

    }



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

    //Disabling onrowClick as per PP-100
    //public postonSelectGridRow(e) {

    //    this.onDoubleClickStatementRow(e);

    //}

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

        document.getElementsByClassName("tablinks")[0].className += " active";

        let topelement = <any>document.getElementsByClassName("tabcontent")[0];

        topelement.style.display = "block";

        let resultdiv = <any>document.getElementById("resultsgridrow");

        resultdiv.style.display = "none";

        let returnbutton = <any>document.body.querySelector(".p-btn-return");

        returnbutton.addEventListener("click", this.reshowGridonReturn);

        this.localVariables = new LocalVariables();

        this.localVariables.DUEDATE = this.ConvertToDateFormat(this.entity.duedate);
        this.localVariables.MAILEDDATE = this.ConvertToDateFormat(this.entity.maileddate);
        this.localVariables.PERIODEND = this.ConvertToDateFormat(this.entity.periodend);

        this.opscCheckResult = this.entity.opscChecks;

        this.opscCheckData = { data: this.opscCheckResult, total: this.opscCheckResult.length };

        this.opscCheckConfig.height = 140;

        this.opscTransactionResult = this.entity.opscStatementTransactions;

        this.opscTransactionData = { data: this.opscTransactionResult, total: this.opscTransactionResult.length };

        this.opscTransactionConfig.height = 140;

        this.myStartEntity.STATEMENTKEY = "0";

        let bSavedParameters: boolean = false;

        if (localStorage.getItem("savedStatementQueueSearch")) {

           this.PopDropDownDataForSearchFromSavedSearch()
           bSavedParameters = true;
        }

        if (!bSavedParameters) {
            this.myTestEntity = this.service.SearchDataForDetail(this.myStartEntity, this.controllerName).subscribe(

                result => {

                    console.log(result.json().entity);

                    this.myTestEntity = result.json().entity;

                    this.PopDropDownDataForSearch();

                });

        }

        console.log("currlogin");
        console.log(this.entity.currlogin);

        console.log("curr");
        console.log(this.entity.curr);

        if (this.entity.curr == this.entity.currlogin)
        {
            this.bCanForward = true;
           // this.mode = UserMessages.PageModeEdit;
            this.sCanForwardDisabled = "";
        }

        console.log("this.bCanForward");
        console.log(this.bCanForward);

        console.log("this.entity.stmtlvl");
        console.log(this.entity.stmtlvl);

        console.log("this.entity.paris_status_cd");
        console.log(this.entity.paris_status_cd);

        let mstatus: string = <string>this.entity.paris_status_cd;

        console.log("mstatus");
        console.log(mstatus);

        this.bCanCycle = false;

        if (this.bCanForward)
        {

            if (mstatus == "2030" || mstatus == "2025" )
            {
                this.bCanCycle = true;
            }

        }


        console.log("this.bCanCycle");
        console.log(this.bCanCycle);


        console.log("within postSelectedRecord");
        console.log("this.entity");
        console.log(this.entity);


        
    }

    private cycleStatement()
    {

        this.entity.updateflag = "cs";
        this.entity.flag = 1;

        this.controllerName = "OPSCStatementQueue";

        console.log("about to save");

        this.isLoading = true;


        try {


            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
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

    private showForwardDialog()
    {

        if (!(parseInt(this.entity.grossamount) > 0)) {

            this.showConfirmation('This statement has a zero dollar amount.  Are you sure you want to forward it?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.bShowForwardDialog = true;
                }
                else {
                    this.bShowForwardDialog = false;
                }
            });
        }

        this.bShowForwardDialog

        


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
        
        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                this.bShowForwardDialog = false;
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);
                
                this.getGridSelectedRecord(this.entity);

            }
            else
                
                this.getGridSelectedRecord(this.entity);

        }
        if (message.status) {

            this.bShowForwardDialog = false;
            this.isLoading = false;
            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);

            this.getGridSelectedRecord(this.entity);


        }

    }




    ngOnInit() {

        this.overrideActualAccessControl(true, true, true);

        this.setWindowAccessId(this.globalSettings);

        this.SetSpliterHeight(window.innerHeight);

        this.myStartEntity.STATEMENTKEY = "0";

        this.customGridConfig = this.cloneGridConfig();

        let bsavedsearch: boolean = false;

        this.fillAutoComplete();

        if (localStorage.getItem("savedStatementQueueSearch")) {

            this.PopDropDownDataForSearchFromSavedSearch();

            this.performSearch();

            bsavedsearch = true;

            
        }


        if (!bsavedsearch) {
            this.myTestEntity = this.service.SearchDataForDetail(this.myStartEntity, this.controllerName).subscribe(

                result => {

                    console.log(result.json().entity);

                    this.myTestEntity = result.json().entity;

                    this.PopDropDownDataForSearch();

                });
        }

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

        this.localVariables.ProductOwnerSearch = savedStatementQueueSearch.ProductOwnerSearch;
        this.localVariables.FilterManagerAssignment = savedStatementQueueSearch.FilterManagerAssignment;
        this.localVariables.FilterPreparationAssignment = savedStatementQueueSearch.FilterPreparationAssignment;
        this.localVariables.FilterCurrentAssignment = savedStatementQueueSearch.FilterCurrentAssignment;

        this.localVariables.ProductOwnerSearch_val = savedStatementQueueSearch.ProductOwnerSearch_val;
        this.localVariables.FilterManagerAssignment_val = savedStatementQueueSearch.FilterManagerAssignment_val;
        this.localVariables.FilterPreparationAssignment_val = savedStatementQueueSearch.FilterPreparationAssignment_val;
        this.localVariables.FilterCurrentAssignment_val = savedStatementQueueSearch.FilterCurrentAssignment_val;

        this.searchModel.STARTDATE = savedStatementQueueSearch.STARTDATE;
        this.searchModel.ENDDATE = savedStatementQueueSearch.ENDDATE;

        //this.searchModel.is_international = savedStatementQueueSearch.is_international;

        console.log("savedStatementQueueSearch.is_international");

        console.log(savedStatementQueueSearch.is_international);

        //let is_international = <HTMLInputElement><any>document.getElementById("is_international");
        //if (this.searchModel.is_international == 1)
        //{
        //    console.log("is_international.checked = true;");
        //    is_international.checked = true;
        //    this.entity.is_international = 1;
        //}
        //else
        //{
        //    console.log("is_international.checked = false;");
        //    is_international.checked = false;
        //    this.entity.is_international = 0;
        //}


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

        this.localVariables.ProductOwnerSearch = [];
        this.localVariables.FilterManagerAssignment = "";
        this.localVariables.FilterPreparationAssignment = "";
        this.localVariables.FilterCurrentAssignment = "";

        this.localVariables.ProductOwnerSearch_val = "";
        this.localVariables.FilterManagerAssignment_val = "";
        this.localVariables.FilterPreparationAssignment_val = "";
        this.localVariables.FilterCurrentAssignment_val = "";

        //this.localVariables.productOwners = new Array<ItemData>();

        //for (var _i = 0; _i < this.myTestEntity.productowners.length; _i++) {

        //    var mitemData = new ItemData();

        //    mitemData.itemData = this.myTestEntity.productowners[_i].owner;

        //    mitemData.itemValue = this.myTestEntity.productowners[_i].owner;

        //    this.localVariables.productOwners.push(mitemData);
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


        console.log("showing product types");
        console.log(this.localVariables.dualDataSourceProductTypes);

    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(70);
        });
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.PERIODEND != null)
                    d.PERIODEND = new Date(this.datePipe.transform(d.PERIODEND, Formats.DateFormat));
                if (d.DUEDATE != null)
                    d.DUEDATE = new Date(this.datePipe.transform(d.DUEDATE, Formats.DateFormat));
                //if (d.photoBeginDate != null)
                //    d.photoBeginDate = new Date(this.datePipe.transform(d.photoBeginDate, Formats.DateFormat));
            });
    }

    private fillAutoComplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({}, ApiActionName.GetOPSCOwnerList).subscribe(result => {
            this.autoDataSource.ownerList = result.json();
            this.isLoading = false;
        }, errData => {
            this.isLoading = false;
        });
    }

    public onChangeMultiselect(value, mode: string) {
        switch (mode) {
            case "productOwner":
                [this.searchModel.ownerListSelected, this.searchModel.ownerListString] = this.prepareMultiselectValues(value);
                break;
            default:
                break;
        }
        this.localVariables.ProductOwnerSearch = this.searchModel.ownerListSelected;
        this.localVariables.ProductOwnerSearch_val = this.searchModel.ownerListString;
    }

    private prepareMultiselectValues(value) {
        let multiSelectValue: string = '';
        let multiSelectData: any = [];
        if (value && value.length > 0) {
            value.forEach(d => {
                multiSelectData.push({ itemData: d.itemData, itemValue: d.itemValue });
                multiSelectValue = multiSelectValue + <string>d.itemValue + ",";
            });
            multiSelectValue = multiSelectValue.replace(/,\s*$/, '');
        }
        console.log(multiSelectData, multiSelectValue);
        return [multiSelectData, multiSelectValue == '' ? null : multiSelectValue];
    }

    GridModel = [

        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'contractid', title: 'contractid', width: 40, filterable: true, hidden: true },
        { field: 'status', title: 'Status', width: 75, filterable: true, hidden: true },
        { field: 'periodend', title: 'Period End', width: 78, filterable: true, filter: "date", type: "date"},
        { field: 'duedate', title: 'Due Date', width: 78, filterable: true, filter: "date", type: "date"},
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
        { field: 'owner', title: 'Owner', width: 100, filterable: true },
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
    ownerListSelected: Array<ItemData>;
    ownerListString: string;
    PRODUCTTYPE: string;
    CYCLE: string;
    OFFSCHEDREASON: string;
    //FORECAST: string;
    PAYEE: string;
    PAYTYPEDESC: string;
    CBSPENDINGDATE: string;
    RECEIVABLEDATE: string;
    MAILEDDATE: string;
    CHECKDATE: string;
    CHECKNUMBER: string;
    CHECKAMOUNT: string;
    NOTES: string;

}

class statementQueueSearch {

    ProductOwnerSearch: Array<ItemData>;
    FilterManagerAssignment: string;
    FilterPreparationAssignment: string;
    FilterCurrentAssignment: string;

    ProductOwnerSearch_val: string;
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

    //is_international: any;


}

class LocalVariables {

    ProductOwnerSearch: Array<ItemData>;
    FilterManagerAssignment: string;
    FilterPreparationAssignment: string;
    FilterCurrentAssignment: string;

    ProductOwnerSearch_val: string;
    FilterManagerAssignment_val: string;
    FilterPreparationAssignment_val: string;
    FilterCurrentAssignment_val: string;

    PERIODEND: Date;
    DUEDATE: Date;
    MAILEDDATE: Date;

    STARTDATE: Date;
    ENDDATE: Date;

    productTypes: Array<ItemData>;
    opscLevels: Array<ItemData>;
    opscUsers: Array<ItemData>;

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

class AutoDataSource {
    ownerList: Array<ItemDataInteger> = [];
}


