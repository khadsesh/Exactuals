import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ActionFlags, ToasterType } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { AddOPSCCheckComponent } from './addcheck.component';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'opsc-contract-hist',
    templateUrl: './opsccontracthistory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})

export class OPSCContractHistoryComponent extends BaseComponent {

    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private opscCheckResult: any[];
    private opscCheckData: GridDataResult;
    private opscCheckState: State = { skip: this.state.skip, take: this.state.take };
    public toggleSearchPanel: boolean = true;
    private localVariables: LocalVariables;

    private fetchDetailEntity: FetchDetailEntity;

    private opscTransactionResult: any[];
    private opscTransactionData: GridDataResult;
    private opscTransactiontate: State = { skip: this.state.skip, take: this.state.take };

    private opscCheckConfig = this.cloneGridConfig();

    private opscTransactionConfig = this.cloneGridConfig();

    private myStartEntity: Entity;

    private myTestEntity: any;

    windoFlag: string = "";
    columnSeqNbr: number = 0;
    rowNumber: number = 0;
    levelIndicator: number = 0;
    rowSeqNbr: number = 0;
    isOpenedAddCheckDlg: boolean;
    itemCode: string = "";
    isOpenedItemRefDlg: boolean;
    private isOpenedPreviewDlg: boolean;
    private selectedContractGroup: any;
    private isSearchRequired: boolean = true;
    private iSelectedTab: any;



    //private searchModel: Entity;


    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public fservice: FlyOffSearchService, private zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);

        this.entity = new Entity();

        this.myStartEntity = new Entity();

        this.autoDataSource = new AutoDataSource();

        this.localVariables = new LocalVariables();
        
        this.searchModel = new Entity();

        this.localVariables.dualDataSourceProductTypes = new Array<ItemData>();

        this.localVariables.dualDataSourceSelectedProductTypes = new Array<ItemData>();

        this.localVariables.initialSelectedDataSource = new Array<ItemData>();

        this.localVariables.initialleftDataSource = new Array<ItemData>();

        this.localVariables.dualDataSourceLevels = new Array<ItemData>();

        this.localVariables.dualDataSourceLevelsSelected = new Array<ItemData>();

        this.menuItems = [{ displayName: 'Add Manual Pymt Check', index: 1, isEnable: false, shortCutKey: 'Alt + M' }];

        this.selectedMenuValue = '/participation/opsc-contract-hist';

        this.fetchDetailEntity = new FetchDetailEntity();

        this.iSelectedTab = 0;

    }



    private onclickSaveCheckSuccess(message) {
        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                this.isOpenedItemRefDlg = false;
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);

                this.iSelectedTab = 2;
                this.getGridSelectedRecord(this.fetchDetailEntity);
                this.hideAllTabsShowIndex(1);
            }
            else
                this.iSelectedTab = 2;
                this.getGridSelectedRecord(this.fetchDetailEntity);
                this.hideAllTabsShowIndex(1);
            return;
        }
        if (message.status) {

            this.isOpenedAddCheckDlg = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);

            this.iSelectedTab = 2;
            this.getGridSelectedRecord(this.fetchDetailEntity);
            this.hideAllTabsShowIndex(1);

        }
    }




    public displayAddCheckDialog() {


        this.isOpenedAddCheckDlg = true;


    }



    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(d => { if (d.displayName == "Add Row" || d.displayName == "Add Column" || d.displayName == "Assign Item" || d.displayName == "UnAssign Item" || d.displayName == "Item Ref") d.isEnable = true; });
        this.disableAllButtons()
    }


    public onMenuItemClicked(e) {

        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;

        if (this.selectedMenuItem.menuItem.isEnable) {
            switch (e.menuItem.displayName) {
                case "Add Manual Pymt Check":
                    {

                            this.windoFlag = 'R';
                            this.isOpenedAddCheckDlg = true;
                            this.mode = UserMessages.PageModeAdd;
                        
                        break;
                    }

                default:
            }
        }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }


    private closeDlg() {

        this.isOpenedAddCheckDlg = false;

        this.selectedMenuItem.menuItem.displayName = "";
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

    public allPaymentsReport()
    {
        this.isLoading = true;

        let request: excel_gen_queue = new excel_gen_queue();

        request.sql_command = "EXEC DBO.NPC_SP_PAR_OPSC_GET_ALL_PAYMENTS_REPORT_CALLER";
        request.document_description = "OPSC all payments report";

        request.flag = 1;

        this.controllerName = "GenericExcelGenerationRequest";

        console.log("about to save");


        try {


            this.service.InsertUpdateData(request, "GenericExcelGenerationRequest").subscribe(result => {
                this.message = result.json();
                if (this.message.status) {

                    this.showMessage("Successfully queued All Payments Report, you will receive an email shortly.", "All Payments Report Successfully Qeueued.");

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


    public performSearch() {

        this.isLoading = true;

        this.iSelectedTab = 0;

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
        catch (Error)
        { let bozo = Error.message; }


        this.searchModel.STARTDATE = mystartdate;

        this.searchModel.ENDDATE = myenddate;



        console.log("Start Date:");
        console.log(this.localVariables.STARTDATE);
        console.log("End Date:");
        console.log(this.localVariables.ENDDATE);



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
        this.searchModel.ownerListString = this.localVariables.ProductOwnerSearch_val;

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

        //let int_element = <any>document.getElementById("is_international");

        //console.log("int_element");
        //console.log(int_element);


        //if (int_element.checked) {

        //    this.searchModel.is_international = 1;
        //}
        //else {
        //    this.searchModel.is_international = 0;
        //}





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
        savedStatementQueueSearch.PRODUCTNAME = this.searchModel.PRODUCTNAME;
        savedStatementQueueSearch.PRODUCTNO = this.searchModel.PRODUCTNO;
        savedStatementQueueSearch.PARTID = this.searchModel.PARTID;
        savedStatementQueueSearch.LASTNAME = this.searchModel.LASTNAME;
        savedStatementQueueSearch.FIRSTNAME = this.searchModel.FIRSTNAME;
        savedStatementQueueSearch.PARTTYPE = this.searchModel.PARTTYPE;
        savedStatementQueueSearch.STMTTYPE = this.searchModel.STMTTYPE;
        savedStatementQueueSearch.COMPANY = this.searchModel.COMPANY;
        savedStatementQueueSearch.PAYEE = this.searchModel.PAYEE;
        //savedStatementQueueSearch.is_international = this.searchModel.is_international;



        //save the thing into the browser local storage
        if (localStorage.getItem("savedContractHistorySearch")) {
            localStorage.removeItem("savedContractHistorySearch");
            localStorage.setItem("savedContractHistorySearch", JSON.stringify(savedStatementQueueSearch));
        }
        else {
            localStorage.setItem("savedContractHistorySearch", JSON.stringify(savedStatementQueueSearch));
        }
        console.log(this.searchModel);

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



    }
    
    public hideAllTabsShowIndex(index: any)
    {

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

    public postonDoubleClickGridRow(e) {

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
        catch (Error)
        { let bozo = Error.message; }



    }



    public postSelectedRecord() {


        if (this.iSelectedTab == 0) {

            document.getElementsByClassName("tablinks")[0].className += " active";

            let topelement = <any>document.getElementsByClassName("tabcontent")[0];

            topelement.style.display = "block";
        }


        let resultdiv = <any>document.getElementById("resultsgridrow");

        resultdiv.style.display = "none";



        let returnbutton = <any>document.body.querySelector(".p-btn-return");

        returnbutton.addEventListener("click", this.reshowGridonReturn);


        this.localVariables = new LocalVariables();

        console.log("Entity Detail:");

        console.log(this.entity);

        this.localVariables.DUEDATE = this.ConvertToDateFormat(this.entity.duedate);
        this.localVariables.MAILEDDATE = this.ConvertToDateFormat(this.entity.maileddate);
        this.localVariables.PERIODEND = this.ConvertToDateFormat(this.entity.periodend);

        this.opscCheckResult = this.entity.opscChecks;

        try {
            this.opscCheckData = { data: this.opscCheckResult, total: this.opscCheckResult.length };
        }
        catch (error)
        {
            console.log(error);
        }

        this.opscCheckConfig.height = 90;

        this.opscTransactionResult = this.entity.opscStatementTransactions;

        this.opscTransactionData = { data: this.opscTransactionResult, total: this.opscTransactionResult.length };

        this.opscTransactionConfig.height = 300;



        if (localStorage.getItem("savedContractHistorySearch")) {


            this.PopDropDownDataForSearchFromSavedSearch()

         
            return;

        }

        this.myStartEntity.STATEMENTKEY = "0";

        this.myTestEntity = this.service.SearchDataForDetail(this.myStartEntity, this.controllerName).subscribe(

            result => {

                console.log(result.json().entity);

                this.myTestEntity = result.json().entity;

                this.PopDropDownDataForSearch();

            });



    }

    private handleGridRowSelect(e) {


        console.log(e.dataItem);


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

    }



    private onClearStartDate() {

        this.localVariables.STARTDATE = undefined;

    }

    private onClearEndDate() {

        this.localVariables.ENDDATE = undefined;

    }

    private onEndDateChange(value) {

        this.localVariables.ENDDATE = value;


    }

    private onStartDateChange(value) {

        this.localVariables.STARTDATE = value;

    }


    public PopDropDownDataForSearchFromSavedSearch() {

        let savedStatementQueueSearch = JSON.parse(localStorage.getItem("savedContractHistorySearch"));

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
        //this.entity.is_international = savedStatementQueueSearch.is_international;

        this.searchModel.STARTDATE = savedStatementQueueSearch.STARTDATE;
        this.searchModel.ENDDATE = savedStatementQueueSearch.ENDDATE;
        this.searchModel.PRODUCTNAME = savedStatementQueueSearch.PRODUCTNAME;
        this.searchModel.PRODUCTNO = savedStatementQueueSearch.PRODUCTNO;
        this.searchModel.PARTID = savedStatementQueueSearch.PARTID;
        this.searchModel.LASTNAME = savedStatementQueueSearch.LASTNAME;
        this.searchModel.FIRSTNAME = savedStatementQueueSearch.FIRSTNAME;
        this.searchModel.PARTTYPE = savedStatementQueueSearch.PARTTYPE;
        this.searchModel.STMTTYPE = savedStatementQueueSearch.STMTTYPE;
        this.searchModel.COMPANY = savedStatementQueueSearch.COMPANY;
        this.searchModel.PAYEE = savedStatementQueueSearch.PAYEE;

        //this.searchModel.is_international = savedStatementQueueSearch.is_international;

        //console.log("savedStatementQueueSearch.is_international");

        //console.log(savedStatementQueueSearch.is_international);

        //let is_international = <HTMLInputElement><any>document.getElementById("is_international");
        //if (this.searchModel.is_international == 1) {
        //    is_international.checked = true;
        //    this.entity.is_international = 1;
        //}
        //else {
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






    ngOnInit() {


        //this.overrideActualAccessControl(true, true, true);

        this.setWindowAccessId(this.globalSettings);

        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();


        if (localStorage.getItem("savedContractHistorySearch")) {


            this.PopDropDownDataForSearchFromSavedSearch()

            this.performSearch();

            return;

        }


        this.myStartEntity.STATEMENTKEY = "0";


        this.myTestEntity = this.service.SearchDataForDetail(this.myStartEntity, this.controllerName).subscribe(

            result => {

                console.log(result.json().entity);

                this.myTestEntity = result.json().entity;

                this.PopDropDownDataForSearch();


            });
        

    }


    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(70);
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
        return [multiSelectData, multiSelectValue == '' ? null : multiSelectValue];
    }

    GridModel = [

        { field: 'is_paris_only', title: 'is_paris_only', width: 40, filterable: true, hidden: true },
        { field: 'paris_contract_id', title: 'paris_contract_id', width: 40, filterable: true, hidden: true },
        { field: 'payee_id', title: 'payee_id', width: 75, filterable: true, hidden: true },
        { field: 'statement_day_id', title: 'statement_day_id', width: 75, filterable: true, hidden: true },
        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'contractid', title: 'contractid', width: 40, filterable: true, hidden: true },
        { field: 'status', title: 'Status', width: 75, filterable: true, hidden: true },
        { field: 'productname', title: 'ProductName', width: 300, filterable: true, hidden: true },
        { field: 'productno', title: 'Product No', width: 200, filterable: true },
        { field: 'owner', title: 'Owner', width: 70, filterable: true },
        { field: 'partid', title: 'Part ID', width: 250, filterable: true },
        { field: 'periodend', title: 'Period End', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'duedate', title: 'Due Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'cycle', title: 'Cycle', width: 70, filterable: true, hidden: false },
        { field: 'productname', title: 'Product Name', width: 300, filterable: true },
        { field: 'grossamount', title: 'Gross Amount', width: 120, filterable: false, format: "{0:c}" },
        { field: 'stmtlvl', title: 'Stmt Level', width: 90, filterable: true },
        { field: 'negativetype', title: 'NegativeType', width: 90, filterable: true, hidden: true },
        //{ field: 'priority', title: 'Priority', width: 88, filterable: true, hidden: true },
        { field: 'parttype', title: 'PartType', width: 88, filterable: true, hidden: true },
        { field: 'stmttype', title: 'StmtType', width: 88, filterable: true, hidden: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true, hidden: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true, hidden: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true, hidden: true },
        { field: 'stmtlvl', title: 'StmtLvl', width: 90, filterable: true, hidden: true },

        { field: 'producttype', title: 'ProductType', width: 100, filterable: true, hidden: true },

        { field: 'offschedreason', title: 'OffSchedReason', width: 120, filterable: true, hidden: true },
        //{ field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}", hidden: true },
        { field: 'payee', title: 'Payee', width: 300, filterable: true, hidden: true },
        { field: 'paytype', title: 'PayType', width: 120, filterable: true, hidden: true },
        { field: 'cbspendingdate', title: 'CBS Pending Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'receivabledate', title: 'Receiveable Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'maileddate', title: 'Mailed Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checkdate', title: 'Check Date', width: 88, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checknumber', title: 'Check Number', width: 40, filterable: true },
        { field: 'checkamount', title: 'Check Amount', width: 40, filterable: true, format: "{0:c}" },
        { field: 'notes', title: 'notes', width: 40, filterable: true, hidden: true }


    ]


    GridModelContractHistory = [


        { field: 'statementkey', title: 'statementkey', width: 40, filterable: true, hidden: true },
        { field: 'contractid', title: 'contractid', width: 40, filterable: true, hidden: true },
        { field: 'status', title: 'Status', width: 75, filterable: true, hidden: true },
        { field: 'productname', title: 'Product Name', width: 120, filterable: true, hidden: true },
        { field: 'productno', title: 'Product No', width: 50, filterable: true },
        { field: 'owner', title: 'Owner', width: 100, filterable: true },
        { field: 'partid', title: 'Part ID', width: 120, filterable: true },
        { field: 'periodend', title: 'Period End', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'duedate', title: 'Due Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'offschedreason', title: 'OS Rsn', width: 120, filterable: true},
        { field: 'cycle', title: 'Cycle', width: 40, filterable: true },
        { field: 'productname', title: 'Product Name', width: 150, filterable: true },
        { field: 'grossamount', title: 'Gross Amount', width: 100, filterable: false, format: "{0:$#,##0;($#,##0)}", alignment: 'text-right' },
        { field: 'stmtlvl', title: 'Stmt Level', width: 90, filterable: true },
        { field: 'negativetype', title: 'Negative Type', width: 90, filterable: true, hidden: true },
        //{ field: 'priority', title: 'Priority', width: 88, filterable: true, hidden: true },
        { field: 'parttype', title: 'Part Type', width: 88, filterable: true, hidden: true },
        { field: 'stmttype', title: 'Stmt Type', width: 88, filterable: true, hidden: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true, hidden: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true, hidden: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true, hidden: true },
        { field: 'stmtlvl', title: 'Stmt Lvl', width: 90, filterable: true, hidden: true },

        { field: 'producttype', title: 'ProductType', width: 100, filterable: true, hidden: true },
        { field: 'offschedreason', title: 'OffSchedReason', width: 120, filterable: true, hidden: true },
        //{ field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}", hidden: true },
        { field: 'payee', title: 'Payee', width: 300, filterable: true, hidden: true },
        { field: 'paytype', title: 'PayType', width: 120, filterable: true, hidden: true },
        { field: 'cbspendingdate', title: 'CBS Pending Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'receivabledate', title: 'Receiveable Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'maileddate', title: 'Mailed Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checkdate', title: 'Check Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'checknumber', title: 'Check Number', width: 80, filterable: true },
        { field: 'checkamount', title: 'Check Amount', width: 80, filterable: true, format: "{0:c}" },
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
        { field: 'eid', title: 'eid', width: 60, filterable: true }

    ]

}


class excel_gen_queue
{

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


class Entity {


    public IS_PARIS_ONLY: any;
    public PARIS_CONTRACT_ID: any;
    public PAYEE_ID: any;
    public STATEMENT_DAY_ID: any;
    public STATEMENTKEY: any;
    public CONTRACTID: any;
    public STATUS: string;
    public PERIODEND: string;
    public DUEDATE: string;
    public MAILEDDATE: string;
    public CYCLE: string;

    public PRODUCTNAME: string;
    public PRODUCTNO: string;
    public PARTID: string;
    public GROSSAMOUNT: any;
    public NEGATIVETYPE: string;
    //public PRIORITY: string;
    public PARTTYPE: string;
    public STMTTYPE: string;
    public OWNER: string;
    public ownerListSelected: Array<ItemData>;
    public ownerListString: string;
    public PREP: string;
    public MGR: string;
    public CURR: string;
    public STMTLVL: string;
    public PRODUCTTYPE: string;
    public OFFSCHEDREASON: string;
    //public FORECAST: any;
    public PAYEE: string;
    public PAYTYPE: string;
    public CBSPENDINGDATE: string;
    public RECEIVABLEDATE: string;
    public CHECKDATE: string;
    public CHECKNUMBER: string;
    public CHECKAMOUNT: string;
    public NOTES: string;
    public STARTDATE: string;
    public ENDDATE: string;
    public LASTNAME: string;
    public FIRSTNAME: string;
    public COMPANY: string;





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

    STARTDATE_1: Date;
    ENDDATE_1: Date;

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

class statementQueueSearch {

    //is_international: any;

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

    PRODUCTNAME: string;
    PRODUCTNO: string;
    PARTID: string;
    LASTNAME: string;
    FIRSTNAME: string;
    PARTTYPE: string;
    STMTTYPE: string;
    COMPANY: string;
    PAYEE: string;


}


class ContractSearchEntity {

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
    PREP: string;
    SPECASSIGNMENT: string;
    PREPUSERID: string;
    PREPASSIGNMENT: string;
    MANUSERID: string;
    MANASSIGNMENT: string;
    MGR: string;
    DIVISION: string;
    PAYMENTTYPE: string;
    PAYTYPEDESC: string;
    OWNER: string;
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