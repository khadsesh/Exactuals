import { Injectable, Inject, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { GlobalSettings } from '../app/config/global-settings';

@Injectable()
export class AuthenticationService {
    endPointBaseurl: string;
    headers: Headers;
    options: RequestOptions;
    public message: any;

    constructor(private _http: Http, private globalSettings: GlobalSettings, private _router: Router, private zone: NgZone, @Inject('ORIGIN_URL') originUrl: string) {
        this.headers = new Headers({
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'Content-Type': 'application/json',
            'Accept': 'q=0.8;application/json;q=0.9',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'If-Modified-Since': '0',
            'PARISToken': ''
        });
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        this.endPointBaseurl = originUrl;
    }

    logout() {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.get(this.endPointBaseurl + '/api/Login/LogoutUser/', this.options).catch(err => this.handleError("Search Data", err));
    }

    login(param: any) {
        let body = JSON.stringify(param);        
        this.options = new RequestOptions({ headers:  new Headers({
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'Content-Type': 'application/json',
            'Accept': 'q=0.8;application/json;q=0.9',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'If-Modified-Since': '0'
            })
        });
        return this._http.post(this.endPointBaseurl + '/api/Login/AthenticateUser/', body, this.options).catch(err => this.handleError("Search Data", err));
    }

    SetSessionForApplicationId(param: any) {
        let params: URLSearchParams = new URLSearchParams();
        for (var key in param) {
            if (param.hasOwnProperty(key)) {
                let val = param[key];
                params.set(key, val);
            }
        }
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers, search: params });
        return this._http.get(this.endPointBaseurl + '/api/Login/SetSessionForApplicationID/', this.options).catch(err => this.handleError("Search Data", err));
    }

    ValidateUserSession(): Observable<any> {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + '/api/Login/ValidateUserSession', null, this.options).catch(err => this.handleError("Check Credentials", err));
    }

    protected handleError(MethodName: string, error: Response | any) {
        return Observable.throw("Something went wrong in \n" + MethodName + "  method \n Please contact Administrator \n");
    }

    public GetMenuSubMenu(): Observable<any> {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.get(this.endPointBaseurl + '/api/Login/GetMenuSubMenu', this.options).catch(err => this.handleError("GetMenuSubMenu", err));

    }

    public GetHomeAccess(): Observable<any> {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.get(this.endPointBaseurl + '/api/Login/GetHomeAccess', this.options).catch(err => this.handleError("GetHomeAccess", err));
    }

    public GetKeyForEncryption(): Observable<any> {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + '/api/Login/GetKeyForEncryption', null, this.options).catch(err => this.handleError("GetKeyForEncryption", err));
    }

    public GetWindowAccessForUserRole(param: any) {
        let params: URLSearchParams = new URLSearchParams();
        for (var key in param) {
            if (param.hasOwnProperty(key)) {
                let val = param[key];
                params.set(key, val);
            }
        }
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers, search: params });
        return this._http.get(this.endPointBaseurl + '/api/Login/GetWindowAccessForUserRole/', this.options).catch(err => this.handleError("GetWindowAccessForUserRole", err));
    }

    public SetFavourites(param: any) {
        let body = JSON.stringify(param);
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + '/api/SharedServices/setFavourites', body, this.options).catch(err => this.handleError("SetFavourites", err));
    }

    public SetDefaultScreen(param: any) {
        let body = JSON.stringify(param);
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + '/api/SharedServices/setDefaultScreen', body, this.options).catch(err => this.handleError("SetDefaultScreen", err));
    }

    private UpdateHeaderForAccessToken() {
        if (sessionStorage.accessToken)
            this.headers.set('PARISToken', `Bearer ${sessionStorage.accessToken}`);
    }
}