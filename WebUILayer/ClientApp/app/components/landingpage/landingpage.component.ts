import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, OnDestroy, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent } from '../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../providers/providers.component';
import { FormsModule } from '@angular/forms';
import { GlobalSettings, UserSelection, UserSelectionDataStaging } from "../../config/global-settings";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AppsettingsModel, ApplicationId } from '../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'landingpage',
    templateUrl: './landingpage.component.html',
    encapsulation: ViewEncapsulation.None,
    styleUrls: ['landingpage.component.css'],
    host: { '(window:resize)': 'resizeViewport(90)' }
})

export class LandingPageComponent extends BaseComponent implements OnDestroy {
    public menus: any[];
    public currentDate = Date.now();
    public calHeight: number;
    private appsettingsData = new AppsettingsModel();
    public reportServerBaseUrl: string;
    constructor(public aservice: AuthenticationService,
        public _router: Router, private zone: NgZone, private globalSettings: GlobalSettings, private _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-landing-page");
        this.isLoading = true;
        this.enviOptions.toggleMainMenu = false;
        this.enviOptions.toggleShortCutKeyPanel = false;
        this.enviOptions.toggleHelp = false;
        this.entity = new Entity();
        this.globalSettings.showMenu = false;
        this.globalSettings.savedDefaultScreen.routelink = '';
        this.resetGlobleVariables()
    }

    ngOnInit() {
        this.aservice.ValidateUserSession().subscribe(result => {
            this.message = result.json();
            if (!this.message.status) {
                this.zone.run(() =>
                    this._router.navigate(['/login']));
            }
            else
                this.getHomeAccess();
        }, errData => { this.isLoading = false });
        this.resizeViewport(90);
    }

    getHomeAccess() {
        forkJoin([this.service.GetDatafromJSONFile("ClientConfiguration"), this.aservice.GetHomeAccess()]).subscribe(results => {
            this.appsettingsData = results[0].json();
            let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            this.reportServerBaseUrl = strReportServer[0] + '/Reports/Pages/Folder.aspx?ItemPath=%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + '%2f';
            if (results[1].json().message.status)
                this.menus = results[1].json().entityList;
            else
                this.showMessage(results[1].json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    updateSelection(selectedMenu) {
        this.isLoading = true;
        this.globalSettings.showMenu = false;
        this.entity.ApplicationId = selectedMenu.applicationId;
        this.aservice.SetSessionForApplicationId(this.entity).subscribe(result => {
            this.message = result.json();
            if (!this.message.status) {
                this.showMessage(this.message.lastUserMessage);
                this.isLoading = false;
            }
            else {
                sessionStorage.accessToken = this.message.accessToken;
                sessionStorage.maskInd = this.message.outParam.maskInd;
                this.globalSettings.selectedModuleAppIdFromLandingPage = selectedMenu.applicationId;
                switch (selectedMenu.applicationId) {
                    case 1001:
                        this.globalSettings.selectedModuleName = 'DATA STAGING';
                        break;
                    case 1002:
                        this.globalSettings.selectedModuleName = 'RESIDUALS';
                        break;
                    case 1003:
                        this.globalSettings.selectedModuleName = 'PARTICIPATIONS';
                        break;
                    case 1004:
                        this.globalSettings.selectedModuleName = 'ADMINISTRATION';
                        break;                  
                    default: this.globalSettings.selectedModuleName = null;
                        break;
                }
                this.zone.run(() => this._router.navigate([selectedMenu.routelink]));
            }
        },
            errData => { this.isLoading = false; });
    }

    ngOnDestroy() {
        this.renderer.removeClass(document.body, "app-landing-page");
    }

    resizeViewport(fixValue) {
        this.calHeight = window.innerHeight - fixValue;
    }

    resetGlobleVariables() {
        this.globalSettings.selectedModuleAppIdFromLandingPage = 0;
        this.globalSettings.mySelections = new UserSelection();
        this.globalSettings.dataStagingUserSelection = new UserSelectionDataStaging();
        this.globalSettings.adminSecuritySelectedAppId = 0;
        this.globalSettings.adminSecuritySelectedRoleId = 0;
        this.globalSettings.setupRoutId = 0;
        this.globalSettings.selectedModuleName = null;
    }
}

export class Entity {
    UserName: string;
    UserId: string;
    Password: string;
    ApplicationId: number;
}
