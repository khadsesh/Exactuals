
import { Component, ViewEncapsulation, NgZone, AfterViewInit, isDevMode, Inject, ViewContainerRef, Renderer2, ElementRef, ViewChild, HostListener } from '@angular/core';
import { GlobalSettings, DefaultScreen, UserSelection } from '../../config/global-settings';
import { Router, NavigationStart, NavigationCancel, NavigationEnd, NavigationError } from '@angular/router';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, environmentSettings, ApplicationId } from '../common/constants';
import * as $ from 'jquery';
import { AuthenticationService, NgGridService, ParisDBService, NotificationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from "../../../providers/providers.component";
//import { environment } from '../../environments/environments.json';
const data = require("../../environments/environments.json");


@Component({
    selector: 'app',
    templateUrl: './app.component.html',
    providers: [AuthenticationService, GlobalSettings, NgGridService, ParisDBService, NotificationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch],
    styleUrls: ['./app.component.css'],
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize()'
    }
})
export class AppComponent {
    currenturls: string;
    public EnvAbr: string;
    public Env: string;
    public enviOptions = environmentSettings;
    public showShortcutPanel: boolean;
    public isLoading: any = true;
    private helpContent: any = {
        title: "Set as Default", content: ["Set as Default, allows to pin default screen for individual user for the selected module.",
            "Convenient, to access the screen, which would be entry point to commence the business functionality",
            "e.g. FCA Director can have 4 defaults screens for Admin, Data Staging, Participation and Residuals respectively."],
        videoUrl: "/dist/SetAsDefault.mp4"
    }
    private helpContentMask: any = {
        title: "PII Data Masking", content: ["PII (Perspnally Identified Information) data is being masked for individual user for the selected module.",
            "It helps, to prevent the malicious attack over the business process",
            "e.g. If any user logs in successfully, user can view the PII data as masked (XXX-XX-XXXX) across the application.",
            "Cuurently we have masked Tax Id, SSN, Email, Address and Phone No. with industry standard patterns of masking."],
        videoUrl: "/dist/PIIMasking.mp4"
    }
    public isGlobalProdSearch = false;
    constructor(private _service: AuthenticationService, public _router: Router, private globalSettings: GlobalSettings, private zone: NgZone, @Inject('ORIGIN_URL') originUrl: string, private toastr: ToastsManager, vcr: ViewContainerRef, private toastrOptions: ToastOptions, private renderer: Renderer2, private el: ElementRef, private globalProdSearch: GlobalProdSearch) {
        this.setEnvVariable(originUrl.toLowerCase());
        this.toastr.setRootViewContainerRef(vcr);
        this.toastrOptions.toastLife = 5000;
        this.toastrOptions.positionClass = "toast-top-center";
        this.toastrOptions.showCloseButton = true;
    }

    ngOnInit() {
        if (window.location.hostname == 'paris-upgrade' || window.location.hostname == 'paris') {
            require("style-loader!./app.component.prod.scss");
        }
        else {
            require("style-loader!./app.component.scss");
        }
        this.onWindowResize();
        this.globalProdSearch.toggleProdSearch.subscribe(val => { this.isGlobalProdSearch = val; });
    }

    ngDoCheck() {
        if (this._router.url.indexOf("admin") == -1 || this._router.url.indexOf("datastaging") == -1 || this._router.url.indexOf("landingpage") == -1)
            this.showShortcutPanel = true;
        else
            this.showShortcutPanel = false;
    }

    helpEnable() {
        this.enviOptions.toggleHelp = !this.enviOptions.toggleHelp;
    }

    shortCutKeyEnable() {
        this.enviOptions.toggleShortCutKeyPanel = !this.enviOptions.toggleShortCutKeyPanel;
    }

    showMainMenuFunction() {
        this.enviOptions.toggleMainMenu = !this.enviOptions.toggleMainMenu;
    }

    logout() {
        this.globalSettings.mySelections = new UserSelection();
        this._service.logout().subscribe(result => {
            sessionStorage.clear();
            let message = result.json();
            if (!message.status) {
                this.toastr.error(message.lastUserMessage, '', this.toastrOptions);
            }
            this.globalSettings.isLogout = true;
            this.globalSettings.LoggedInuser = "";
            localStorage.clear();
            this.renderer.addClass(document.body, "Hidelogin");
            this.zone.run(() =>
                this._router.navigate(['./login']))

        },
            errData => { });
    }

    onWindowResize() {
        if (window.innerWidth <= 768)
            this.enviOptions.toggleMainMenu = true;
    }

    setAsDefault() {
        var objscreen = new DefaultScreen();
        if (this.globalSettings.currentScreen.routelink == this.globalSettings.savedDefaultScreen.routelink) {
            objscreen.nextWindowIdEncrypted = '';
            objscreen.parentIndex = 0;
            objscreen.routelink = '';
        }
        else {
            objscreen.nextWindowIdEncrypted = this.globalSettings.currentScreen.nextWindowIdEncrypted;
            objscreen.parentIndex = this.globalSettings.currentScreen.parentIndex;
            objscreen.routelink = this.globalSettings.currentScreen.routelink;
        }

        this._service.SetDefaultScreen(objscreen).subscribe(result => {
            if (result.json().message.status) {
                this.globalSettings.savedDefaultScreen = objscreen;
                this.toastr.success(UserMessages.SetDefaultSucessMsg, '', this.toastrOptions);
            }
        }
        );
    }

    setEnvVariable(originUrl) {
        
        //var envVar = environment.environments.envType; 
        var envVar = data.environments.envType;

        if (envVar == 'PROD') {
            this.Env = 'Production (PARIS-Upgrade)';
            this.EnvAbr = 'Prod';
        } 
        else if (envVar == 'QA') {
            this.Env = 'Non Production (QA)';
            this.EnvAbr = 'NP';
        }
		else if (envVar == 'UAT') {
            this.Env = 'Non Production (UAT)';
            this.EnvAbr = 'NP';
        }
        else if (envVar == 'STAGING') {
            this.Env = 'Non Production (Staging)';
            this.EnvAbr = 'NP';
        }
        else {
            this.Env = 'Non Production';
            this.EnvAbr = 'NP';
        }

        /* Commented because the environment file now handles this reasoning.
        //if (originUrl.includes('paris-upgrade')) {
        //    this.Env = 'Production (PARIS-Upgrade)';
        //    this.EnvAbr = 'Prod';
        //}
        //else if (originUrl.includes('paris-qa')) {
        //    this.Env = 'Non Production (QA)';
        //    this.EnvAbr = 'NP';
        //}
        //else if (originUrl.includes('paris-uat')) {
        //    this.Env = 'Non Production (UAT)';
        //    this.EnvAbr = 'NP';
        //}
        //else if (originUrl.includes('parisstg')) {
        //    this.Env = 'Non Production (Staging)';
        //    this.EnvAbr = 'NP';
        //}
        //else {
        //    this.Env = 'Non Production';
        //    this.EnvAbr = 'NP';
        //}
        */
    }

    handleSideBarToggle(value) {
        if (window.innerWidth <= 768 && this.enviOptions.toggleMainMenu == false)
            this.enviOptions.toggleMainMenu = value;
    }

    ngAfterViewInit() {
        this._router.events.subscribe((event) => {
            if (event instanceof NavigationStart)
                this.isLoading = true;
            else if (event instanceof NavigationEnd || event instanceof NavigationCancel)
                this.isLoading = false;
            else if (event instanceof NavigationError) {
                this.isLoading = false;
                this.toastr.error(UserMessages.LoadScreenErrMsg, '', this.toastrOptions);
            }
        }, errData => { this.isLoading = false });
    }

    closeSearch() {
        this.globalProdSearch.openGlobalProdSearch(false);
        this.globalProdSearch.closeDialog();
        if ((this.globalSettings.selectedModuleAppIdFromLandingPage == ApplicationId.RESIDUALS) && <HTMLElement>(document.querySelector('[name="product"]')))
            setTimeout(() => { (<HTMLElement>(document.querySelector('[name="product"]'))).focus(); });
    }

    onFlyOffOk() {
        if (this.globalProdSearch.selectedRecord) {
            this.globalProdSearch.flyOffOk();
            this.closeSearch();
        }
        else {
            this.toastr.error(UserMessages.okselectRecord, '', this.toastrOptions);
            return;
        }
    }
}
