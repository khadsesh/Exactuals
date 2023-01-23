import { NgModule, Component, ViewContainerRef, Router, ViewChild, NgZone, Input, Output, EventEmitter  } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { Formats, ActionFlags} from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { AddOPSCCheckComponent } from './addcheck.component';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'opsc-addstatement',
    templateUrl: './addopscstatement.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./opscstatementqueue.component.css']
})


export class AddOPSCStatementComponent extends BaseComponent {

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();

    @Input("windoFlag") windoFlag: any;
    @Input('mode') mode: any;

    @Input('paris_contract_id') PARIS_CONTRACT_ID : any;
    @Input('contractid') CONTRACTID : any;
    @Input("free_form_contract_id") FREE_FORM_CONTRACT_ID: any;
    @Input("payee_id") PAYEE_ID: any;
    @Input("productname") PRODUCTNAME: any;
    @Input("payee") PAYEE: any;
    @Input("contract_entity") contract_entity: any;

    //Sajib / Don  PP-137
    private negativeType: Array<{ itemValue: number, itemData: string }> = [{ itemData: "UnRecouped", itemValue: 1 }, { itemData: "Overpaid", itemValue: 2 }, { itemData: "Receivable", itemValue: 3 }];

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

    columnSeqNbr: number = 0;
    rowNumber: number = 0;
    levelIndicator: number = 0;
    rowSeqNbr: number = 0;
    isOpenAddStmtDlg: boolean;
    itemCode: string = "";
    isOpenedItemRefDlg: boolean;
    private isOpenedPreviewDlg: boolean;
    private selectedContractGroup: any;
    private isSearchRequired: boolean = true;
    private iSelectedTab: any;

    splitAreaHeight: number = 180;

    private isOpenedAddCheckDlg: boolean;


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

        this.controllerName = "OPSCStatementQueue";

        this.togglePanel.showPanelUpdate = true;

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

            this.isOpenAddStmtDlg = false;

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

    public closeCheckDialog()
    {
        this.isOpenedAddCheckDlg = false;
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
                            this.isOpenAddStmtDlg = true;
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


        //console.log("this.onclickCancel.emit();");
        //am here
        this.onclickCancel.emit();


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



        //console.log("Start Date:");
        //console.log(this.localVariables.STARTDATE);
        //console.log("End Date:");
        //console.log(this.localVariables.ENDDATE);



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

        //console.log("Levels Selected:");

        //console.log(levelschosen);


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

        //console.log("Product Types:");

        //console.log(producttype);

        //console.log("Product Owner");

        //console.log(this.localVariables.ProductOwnerSearch_val);

        //this.searchModel.OWNER = this.localVariables.ProductOwnerSearch_val;

        //console.log("Manager Assignment");

        //console.log(this.localVariables.FilterManagerAssignment_val);

        this.searchModel.MGR = this.localVariables.FilterManagerAssignment_val;

        //console.log("Preparation Assignment");

        //console.log(this.localVariables.FilterPreparationAssignment_val);

        this.searchModel.PREP = this.localVariables.FilterPreparationAssignment_val;

        //console.log("Current Assignment");

        //console.log(this.localVariables.FilterCurrentAssignment_val);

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
        savedStatementQueueSearch.PRODUCTNAME = this.searchModel.PRODUCTNAME;
        savedStatementQueueSearch.PRODUCTNO = this.searchModel.PRODUCTNO;
        savedStatementQueueSearch.PARTID = this.searchModel.PARTID;
        savedStatementQueueSearch.LASTNAME = this.searchModel.LASTNAME;
        savedStatementQueueSearch.FIRSTNAME = this.searchModel.FIRSTNAME;
        savedStatementQueueSearch.PARTTYPE = this.searchModel.PARTTYPE;
        savedStatementQueueSearch.STMTTYPE = this.searchModel.STMTTYPE;
        savedStatementQueueSearch.COMPANY = this.searchModel.COMPANY;
        savedStatementQueueSearch.PAYEE = this.searchModel.PAYEE;





        //save the thing into the browser local storage
        if (localStorage.getItem("savedContractHistorySearch")) {
            localStorage.removeItem("savedContractHistorySearch");
            localStorage.setItem("savedContractHistorySearch", JSON.stringify(savedStatementQueueSearch));
        }
        else {
            localStorage.setItem("savedContractHistorySearch", JSON.stringify(savedStatementQueueSearch));
        }

        //console.log(this.searchModel);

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

        //console.log("hideAllTabsShowIndex: index");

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

        //console.log("switchTab");

        //console.log(tabname);

        //console.log("switchTab");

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

        //console.log("Entity Detail:");

        //console.log(this.entity);

        this.localVariables.DUEDATE = this.ConvertToDateFormat(this.entity.duedate);
        this.localVariables.MAILEDDATE = this.ConvertToDateFormat(this.entity.maileddate);
        this.localVariables.PERIODEND = this.ConvertToDateFormat(this.entity.periodend);

        this.opscCheckResult = this.entity.opscChecks;

        this.opscCheckData = { data: this.opscCheckResult, total: this.opscCheckResult.length };

        this.opscCheckConfig.height = 90;

        this.opscTransactionResult = this.entity.opscStatementTransactions;

        this.opscTransactionData = { data: this.opscTransactionResult, total: this.opscTransactionResult.length };

        this.opscTransactionConfig.height = 250;


        if (localStorage.getItem("savedContractHistorySearch")) {


            this.PopDropDownDataForSearchFromSavedSearch()

         
            return;

        }

        this.myStartEntity.STATEMENTKEY = "0";

        this.myTestEntity = this.service.SearchDataForDetail(this.myStartEntity, this.controllerName).subscribe(

            result => {

                //console.log(result.json().entity);

                this.myTestEntity = result.json().entity;

                this.PopDropDownDataForSearch();

            });

        this.localVariables.paymentType_s = this.getItemDataFromContainer(this.localVariables.opscPaymentTypes, this.entity.paymenttype);

    }

    private handleGridRowSelect(e) {


        this.fetchDetailEntity.CONTRACTID = e.dataItem.contractid;
        this.fetchDetailEntity.IS_PARIS_ONLY = e.dataItem.iS_PARIS_ONLY;
        this.fetchDetailEntity.PARIS_CONTRACT_ID = e.dataItem.pariS_CONTRACT_ID;
        this.fetchDetailEntity.PAYEE_ID = e.dataItem.payeE_ID;
        this.fetchDetailEntity.STATEMENTKEY = e.dataItem.statementkey;
        this.fetchDetailEntity.STATEMENT_DAY_ID = e.dataItem.statemenT_DAY_ID;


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

        //console.log("SAVED VALUES");
        //console.log(savedStatementQueueSearch);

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
        this.searchModel.PRODUCTNAME = savedStatementQueueSearch.PRODUCTNAME;
        this.searchModel.PRODUCTNO = savedStatementQueueSearch.PRODUCTNO;
        this.searchModel.PARTID = savedStatementQueueSearch.PARTID;
        this.searchModel.LASTNAME = savedStatementQueueSearch.LASTNAME;
        this.searchModel.FIRSTNAME = savedStatementQueueSearch.FIRSTNAME;
        this.searchModel.PARTTYPE = savedStatementQueueSearch.PARTTYPE;
        this.searchModel.STMTTYPE = savedStatementQueueSearch.STMTTYPE;
        this.searchModel.COMPANY = savedStatementQueueSearch.COMPANY;
        this.searchModel.PAYEE = savedStatementQueueSearch.PAYEE;


        try {

            this.localVariables.STARTDATE = this.ConvertToDateFormat(savedStatementQueueSearch.STARTDATE);
        }
        catch (Error) {

            let bozo = Error.message;

            //console.log("fromDate.value");

            //console.log(bozo);

        }


        try {

            this.localVariables.ENDDATE = this.ConvertToDateFormat(savedStatementQueueSearch.ENDDATE);
        }
        catch (Error) {

            let bozo = Error.message;

            //console.log("toDate.value");

            //console.log(bozo);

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
                    //console.log("error in popdropdowndataforsearch");
                    //console.log(bozo);
                    //console.log("position");
                    //console.log(_i);

                }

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
        //console.log("showing product types");
        //console.log(this.localVariables.dualDataSourceProductTypes);

    }

    //PP-114
    private onPeriodEndDateChange(value) {
        this.localVariables.PERIODEND_S = value;
    }

    private onDueDateChange(value) {
        this.localVariables.DUEDATE_S = value;
    }

    private onMailDateChange(value) {
        this.localVariables.MAILEDDATE_S = value;
    }
    private onPaymentTypeChange(value) {
        this.localVariables.paymentType_s = value;
    }


    ngOnInit() {


        //console.log("Within the Add OPSC Statement Component Section");

        //console.log("this.contract_entity");

        //console.log(this.contract_entity);

        //console.log("PARIS_CONTRACT_ID");

        //console.log(this.PARIS_CONTRACT_ID);

        //console.log("CONTRACTID");

        //console.log(this.CONTRACTID);

        //console.log("FREE_FORM_CONTRACT_ID");

        //console.log(this.FREE_FORM_CONTRACT_ID);

        //console.log("mode");

        //console.log(this.mode);

        this.splitHeight = 360;

        this.opscTransactionConfig.height = 135;

        this.opscCheckConfig.height = 135;

        this.localVariables.opscPaymentTypes = new Array<ItemData>();
        for (var _i = 0; _i < this.contract_entity.opscPaymentTypes.length; _i++) {
            var mitemData = new ItemData();
            mitemData.itemData = this.contract_entity.opscPaymentTypes[_i].paytypedesc;
            mitemData.itemValue = this.contract_entity.opscPaymentTypes[_i].paymenttype;
            this.localVariables.opscPaymentTypes.push(mitemData);
        }

    }

    //sajib
    private onNegativeTypeChange(value) {

        //this.entity.NEGATIVETYPE = this.getItemDataFromContainer(this.negativeType, value);
        this.entity.NEGATIVETYPE = value;
    }


    public saveOffCycleStatement() {

        let myEntity = new Entity();

        myEntity.PERIODEND = new Date(this.localVariables.PERIODEND_S);
        myEntity.DUEDATE = new Date(this.localVariables.DUEDATE_S);
        myEntity.FREE_FORM_CONTRACT_ID = this.contract_entity.freE_FORM_CONTRACT_ID;
        myEntity.IS_PARIS_ONLY = this.contract_entity.iS_PARIS_ONLY;
        myEntity.PARIS_CONTRACT_ID = this.contract_entity.pariS_CONTRACT_ID;
        myEntity.PAYEE_ID = this.contract_entity.payeE_ID;
        myEntity.STATEMENT_DAY_ID = this.datePipe.transform(new Date(this.localVariables.PERIODEND_S), 'yyyyMMdd');
        myEntity.STATEMENTKEY = 0;
        myEntity.CONTRACTID = this.contract_entity.contractid;
        myEntity.STATUS = "";
        myEntity.PERIODEND = new Date(this.localVariables.PERIODEND_S);
        myEntity.DUEDATE = new Date(this.localVariables.DUEDATE_S);

        myEntity.PRODUCTNAME = this.contract_entity.productname;
        myEntity.PRODUCTNO = this.contract_entity.productno;
        myEntity.PARTID = this.contract_entity.partid;
        myEntity.GROSSAMOUNT = <any>this.entity.grossamount;
        myEntity.NEGATIVETYPE = "";
        myEntity.PRIORITY = this.contract_entity.priority;
        myEntity.PARTTYPE = this.contract_entity.parttype;
        myEntity.STMTTYPE = this.contract_entity.stmttype;
        myEntity.PREP = this.contract_entity.prep;
        myEntity.MGR = this.contract_entity.mgr;
        myEntity.CURR = this.contract_entity.curr;
        //myEntity.STMTLVL = this.CONTRACT_ENTITY.curr;
        myEntity.OWNER = this.contract_entity.owner;
        myEntity.PRODUCTTYPE = this.contract_entity.producttype;
        myEntity.CYCLE = this.entity.cycle;
        myEntity.OFFSCHEDREASON = <any>this.entity.offschedulereason;
        myEntity.FORECAST = 0;
        myEntity.PAYEE = this.contract_entity.payee;
        myEntity.PAYMENTTYPE = this.contract_entity.paymenttype;
        myEntity.CBSPENDINGDATE = null;
        myEntity.RECEIVABLEDATE = null;
        myEntity.MAILEDDATE = null;
        myEntity.CHECKDATE = null;
        myEntity.CHECKNUMBER = null;
        myEntity.CHECKAMOUNT = null;
        myEntity.NOTES = this.entity.notes;
        myEntity.PARIS_STATUS_CD = null;
        myEntity.PERIODEND_DT = new Date(this.localVariables.PERIODEND_S);


        this.contract_entity.opscStatementQueueAddUpdateRecord.periodend = new Date(this.localVariables.PERIODEND_S);
        this.contract_entity.opscStatementQueueAddUpdateRecord.duedate = new Date(this.localVariables.DUEDATE_S);
        this.contract_entity.opscStatementQueueAddUpdateRecord.freE_FORM_CONTRACT_ID = this.contract_entity.freE_FORM_CONTRACT_ID;
        this.contract_entity.opscStatementQueueAddUpdateRecord.iS_PARIS_ONLY = this.contract_entity.iS_PARIS_ONLY;
        this.contract_entity.opscStatementQueueAddUpdateRecord.pariS_CONTRACT_ID = this.contract_entity.pariS_CONTRACT_ID;
        this.contract_entity.opscStatementQueueAddUpdateRecord.payeE_ID = this.contract_entity.payeE_ID;
        this.contract_entity.opscStatementQueueAddUpdateRecord.statemenT_DAY_ID = this.datePipe.transform(new Date(this.localVariables.PERIODEND_S), 'yyyyMMdd');
        this.contract_entity.opscStatementQueueAddUpdateRecord.statementkey = 0;
        this.contract_entity.opscStatementQueueAddUpdateRecord.contractid = this.contract_entity.contractid;
        this.contract_entity.opscStatementQueueAddUpdateRecord.status = "";
        this.contract_entity.opscStatementQueueAddUpdateRecord.periodend = new Date(this.localVariables.PERIODEND_S);
        this.contract_entity.opscStatementQueueAddUpdateRecord.duedate = new Date(this.localVariables.DUEDATE_S);

        this.contract_entity.opscStatementQueueAddUpdateRecord.productname = this.contract_entity.productname;
        this.contract_entity.opscStatementQueueAddUpdateRecord.productno = this.contract_entity.productno;
        this.contract_entity.opscStatementQueueAddUpdateRecord.partid = this.contract_entity.partid;
        this.contract_entity.opscStatementQueueAddUpdateRecord.grossamount = <any>this.entity.grossamount;
        this.contract_entity.opscStatementQueueAddUpdateRecord.negativetype = "";
        this.contract_entity.opscStatementQueueAddUpdateRecord.priority = this.contract_entity.priority;
        this.contract_entity.opscStatementQueueAddUpdateRecord.parttype = this.contract_entity.parttype;
        this.contract_entity.opscStatementQueueAddUpdateRecord.stmttype = this.contract_entity.stmttype;
        this.contract_entity.opscStatementQueueAddUpdateRecord.prep = this.contract_entity.prepuserid;
        this.contract_entity.opscStatementQueueAddUpdateRecord.mgr = this.contract_entity.mgr;
        this.contract_entity.opscStatementQueueAddUpdateRecord.curr = this.contract_entity.specuserid;
        //this.CONTRACT_ENTITY.opscStatementQueueAddUpdateRecord.STMTLVL = this.CONTRACT_ENTITY.curr;
        this.contract_entity.opscStatementQueueAddUpdateRecord.owner = this.contract_entity.owner;
        this.contract_entity.opscStatementQueueAddUpdateRecord.producttype = this.contract_entity.producttype;
        this.contract_entity.opscStatementQueueAddUpdateRecord.cycle = this.entity.cycle;
        this.contract_entity.opscStatementQueueAddUpdateRecord.offschedreason = <any>this.entity.offschedulereason;
        this.contract_entity.opscStatementQueueAddUpdateRecord.forecast = 0;
        this.contract_entity.opscStatementQueueAddUpdateRecord.payee = this.contract_entity.payee;
        this.contract_entity.opscStatementQueueAddUpdateRecord.paytype = this.getItemDataFromContainer(this.localVariables.opscPaymentTypes, this.localVariables.paymentType_s);
        this.contract_entity.opscStatementQueueAddUpdateRecord.paymenttype = this.localVariables.paymentType_s;
               
        this.contract_entity.opscStatementQueueAddUpdateRecord.cbspendingdate = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.receivabledate = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.maileddate = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.checkdate = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.checknumber = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.checkamount = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.notes = this.entity.notes;
        this.contract_entity.opscStatementQueueAddUpdateRecord.parisS_STATUS_CD = null;
        this.contract_entity.opscStatementQueueAddUpdateRecord.periodenD_DT = new Date(this.localVariables.PERIODEND_S);
        this.contract_entity.opscStatementQueueAddUpdateRecord.periodenD_DT = new Date(this.localVariables.PERIODEND_S);
        this.contract_entity.opscStatementQueueAddUpdateRecord.negativetype = this.entity.NEGATIVETYPE;



        this.contract_entity.SAVEUPDATEFLAG = "afs";

        this.contract_entity.flag = 1;

        //console.log("my off schedule entity");

        //console.log(myEntity);

        //console.log("this.CONTRACT_ENTITY");
        //console.log(this.contract_entity);

        //console.log("Add the entity to the thing");

        //console.log(this.contract_entity);


        this.controllerName = "OPSCContractList";
        try {


            this.service.InsertUpdateData(this.contract_entity, this.controllerName).subscribe(result => {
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
        catch (Error) {

            let bozo = Error.message;

            //console.log(bozo);

        }
    



    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(70);
        });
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
        { field: 'priority', title: 'Priority', width: 88, filterable: true, hidden: true },
        { field: 'parttype', title: 'PartType', width: 88, filterable: true, hidden: true },
        { field: 'stmttype', title: 'StmtType', width: 88, filterable: true, hidden: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true, hidden: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true, hidden: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true, hidden: true },
        { field: 'stmtlvl', title: 'StmtLvl', width: 90, filterable: true, hidden: true },

        { field: 'producttype', title: 'ProductType', width: 100, filterable: true, hidden: true },

        { field: 'offschedreason', title: 'OffSchedReason', width: 120, filterable: true, hidden: true },
        { field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}", hidden: true },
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
        { field: 'productname', title: 'Product Name', width: 300, filterable: true, hidden: true },
        { field: 'productno', title: 'Product No', width: 200, filterable: true },
        { field: 'owner', title: 'Owner', width: 70, filterable: true },
        { field: 'partid', title: 'Part ID', width: 250, filterable: true },
        { field: 'periodend', title: 'Period End', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'duedate', title: 'Due Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'cycle', title: 'Cycle', width: 40, filterable: true },
        { field: 'productname', title: 'Product Name', width: 300, filterable: true },
        { field: 'grossamount', title: 'Gross Amount', width: 120, filterable: false, format: "{0:$#,##0;($#,##0)}", alignment: 'text-right' },
        { field: 'stmtlvl', title: 'Stmt Level', width: 90, filterable: true },
        { field: 'negativetype', title: 'Negative Type', width: 90, filterable: true, hidden: true },
        { field: 'priority', title: 'Priority', width: 88, filterable: true, hidden: true },
        { field: 'parttype', title: 'Part Type', width: 88, filterable: true, hidden: true },
        { field: 'stmttype', title: 'Stmt Type', width: 88, filterable: true, hidden: true },
        { field: 'prep', title: 'Prep', width: 88, filterable: true, hidden: true },
        { field: 'mgr', title: 'Mgr', width: 88, filterable: true, hidden: true },
        { field: 'curr', title: 'Curr', width: 88, filterable: true, hidden: true },
        { field: 'stmtlvl', title: 'Stmt Lvl', width: 90, filterable: true, hidden: true },

        { field: 'producttype', title: 'ProductType', width: 100, filterable: true, hidden: true },
        { field: 'offschedreason', title: 'OffSchedReason', width: 120, filterable: true, hidden: true },
        { field: 'forecast', title: 'Forecast', width: 120, filterable: false, format: "{0:c}", hidden: true },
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



class Entity {


   public ID: any;
   public FREE_FORM_CONTRACT_ID: any;
   public  IS_PARIS_ONLY: any;
   public  PARIS_CONTRACT_ID: any;
   public  PAYEE_ID: any;
   public  STATEMENT_DAY_ID: any;
   public  STATEMENTKEY: any;
   public  CONTRACTID: any;
   public  STATUS: string;
   public  PERIODEND: Date;
   public  DUEDATE: Date;
   public  PRODUCTNAME: string;
   public  PRODUCTNO: string;
   public  PARTID: string;
   public  GROSSAMOUNT: any;
   public  NEGATIVETYPE: any;
   public  PRIORITY: string;
   public  PARTTYPE: string;
   public  STMTTYPE: string;
   public  PREP: string;
   public  MGR: string;
   public  CURR: string;
   public  STMTLVL: string;
   public  OWNER: string;
   public  PRODUCTTYPE: string;
   public  CYCLE: string;
   public  OFFSCHEDREASON: string;
   public  FORECAST: any;
   public  PAYEE: string;
   public PAYMENTTYPE: any;
   public  CBSPENDINGDATE: Date;
    public     RECEIVABLEDATE: Date;
    public     MAILEDDATE: Date;
    public     CHECKDATE: Date;
    public     CHECKNUMBER: string;
    public     CHECKAMOUNT: any;
    public     NOTES: string;
    public     PARIS_STATUS_CD: any;
    public     PERIODEND_DT: Date;

}

class AutoDataSource {
    statementList: Array<ItemData>;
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

    PERIODEND_S:    string;
    DUEDATE_S:      string;
    MAILEDDATE_S:   string;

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

    opscPaymentTypes: Array<ItemData>;
    paymentType_s: string;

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
    PRIORITY: string;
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

}

