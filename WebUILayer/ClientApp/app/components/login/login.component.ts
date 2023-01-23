import { Component, ElementRef, Inject, ViewEncapsulation, NgZone, AfterViewInit, EventEmitter, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthenticationService, NotificationService, ParisDBService } from '../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../config/global-settings';
import { BaseComponent } from '../common/base.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import * as CryptoJS from 'crypto-js';

@Component({
    selector: 'login-form',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})

export class LoginComponent extends BaseComponent {
    public notificationEntity: NotificationEntity;
    public currentDate = Date.now();
    public disableLoginButton: boolean = false;
    public errorMsg = '';
    public errMsgKeyForEncryption = 'Unable to get Key for encryption'; 
    public domainData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Paramount", itemValue: "paramount" },
    { itemData: "Viacom-CBS", itemValue: "viacomcbs" }, { itemData: "Viacom-MTVN", itemValue: "viacommtvn" }, { itemData: "CORP", itemValue: "corp" }];
    selectedDomainValue: any;
    constructor(public aservice: AuthenticationService, private globalSettings: GlobalSettings, public _router: Router, private zone: NgZone, private _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public notificationService: NotificationService, public service: ParisDBService, private renderer: Renderer2, private activeRoute: ActivatedRoute) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.updateValue('new value here');
        this.entity = new Entity();
        this.notificationEntity = new NotificationEntity();
        this.renderer.addClass(document.body, "Hidelogin");
        this.selectedDomainValue = { itemData: "Paramount", itemValue: "paramount" };
    }

    ngOnInit() {                
        this.notificationService.GetNotificationsToDisplay().subscribe(result => {
            if (result.json().message.status) {
                this.notificationEntity = result.json().entity;
            }
        }, errData => { });        
    }

    public onChangeMenuType(item) {
        this.selectedDomainValue = item;
    }

    public login(): void {  
        this.disableLoginButton = true;
        this.aservice.GetKeyForEncryption().subscribe(result => {
            var dtls = result.json();
            if (dtls.key != "") {
                var key = CryptoJS.enc.Utf8.parse(dtls.key);
                var iv = CryptoJS.enc.Utf8.parse(dtls.iv);

                var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(this.entity.Password), key,
                    {
                        keySize: 128 / 8,
                        iv: iv,
                        mode: CryptoJS.mode.CBC,
                        padding: CryptoJS.pad.Pkcs7
                    });

                this.entity.Password = encrypted.toString();
                this.entity.DomainName = this.selectedDomainValue.itemValue;

                this.aservice.login(this.entity).subscribe(result => {
                    this.message = result.json();
                    if (!this.message.status) {
                        this.entity.Password = '';
                        this.disableLoginButton = false;
                        this.showMessage(this.message.lastUserMessage);
                    }
                    else {
                        this.globalSettings.LoggedInuser = this.message.lastUserMessage.toUpperCase();
                        sessionStorage.accessToken = this.message.accessToken;                        
                        let routeToPage = "./landingpage";
                        this.activeRoute.params.subscribe(params => routeToPage = (params.id == "routeapproval") ? "./processingmanager/promgr-route-approval" : routeToPage);
                        this.renderer.removeClass(document.body, "Hidelogin");
                        this.zone.run(() => this._router.navigate([routeToPage]));
                    }
                }, errData => { console.log("Errors / Warnings" + errData + "Ok"); });
            }
            else {
                this.showMessage(this.errMsgKeyForEncryption, null, null, true);
                this.entity.Password = '';
                this.disableLoginButton = false;
            }

        }, errData => { console.log("Errors / Warnings" + errData + "Ok"); });
    }

    eventEmitBlur(event) {
    }
}

class Entity {
    UserName: string;
    UserId: string;
    Password: string;
    DomainName: string;
}

class NotificationEntity {
    title: string;
    details: string;
    url: string;
    fromDate: any;
    endDate: any;
    isActive: boolean;
}

class User {
    constructor(
        public email: string,
        public password: string) { }
}