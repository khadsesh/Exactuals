import { Injectable, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { AuthenticationService } from "./AuthenticationService";

@Injectable()
export abstract class BaseService {
    endPointBaseurl: string;
    headers: Headers;
    options: RequestOptions;

    constructor(public _http: Http, public aservice: AuthenticationService, @Inject('ORIGIN_URL') originUrl: string) {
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
        this.endPointBaseurl = originUrl + '/api/';
    }

    protected Get(param: any, apicontroller: string, actionname: string): Observable<any> {
        if (this.aservice.ValidateUserSession()) {
            let params: URLSearchParams = new URLSearchParams();
            for (var key in param) {
                if (param.hasOwnProperty(key)) {
                    let val = param[key];
                    params.set(key, val);
                }
            }
            this.UpdateHeaderForAccessToken();
            this.options = new RequestOptions({ headers: this.headers, search: params });
            return this._http.get(this.endPointBaseurl + apicontroller + '/' + actionname, this.options).catch(err => this.handleError("Get - " + apicontroller + "/" + actionname, err));
        }
        else
            return Observable.throw("Something went wrong in \n method \n Please contact Administrator \n");
    }

    protected GetBlob(param: any, apicontroller: string, actionname: string): Observable<any> {
        if (this.aservice.ValidateUserSession()) {
            let params: URLSearchParams = new URLSearchParams();
            for (var key in param) {
                if (param.hasOwnProperty(key)) {
                    let val = param[key];
                    params.set(key, val);
                }
            }
            this.UpdateHeaderForAccessToken();
            this.options = new RequestOptions({ headers: this.headers, search: params, responseType: 3 });
            return this._http.get(this.endPointBaseurl + apicontroller + '/' + actionname, this.options)
                .catch(err => this.handleError("Getblob - " + apicontroller + "/" + actionname, err));
        }
        else
            return Observable.throw("Something went wrong in \n method \n Please contact Administrator \n");
    }

    protected Post(param: any, apicontroller: string, actionname: string): Observable<any> {
        let body = JSON.stringify(param);
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + apicontroller + '/' + actionname, body, this.options).catch(err => this.handleError("Post - " + apicontroller + "/" + actionname, err));
    }

    protected Delete(param: any, apicontroller: string, actionname: string): Observable<any> {
        let bodyval = JSON.stringify(param);
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers, body: bodyval });
        return this._http.delete(this.endPointBaseurl + apicontroller + '/' + actionname, this.options).catch(err => this.handleError("Delete - " + apicontroller + "/" + actionname, err));
    }

    protected DeleteByURLParam(param: any, apicontroller: string, actionname: string): Observable<any> {
        let params: URLSearchParams = new URLSearchParams();
        params.set('objectsToBeDeleted', param);
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers, search: params });
        return this._http.delete(this.endPointBaseurl + apicontroller + '/' + actionname, this.options).catch(err => this.handleError("Delete data by url param", err));
    }

    protected GetJSON(fileURL: string): Observable<any> {
        if (this.aservice.ValidateUserSession()) {
            return this._http.get(this.endPointBaseurl + fileURL).catch(err => this.handleError("JSON data error", err));
        }
        else
            return Observable.throw("Something went wrong in \n method \n Please contact Administrator \n");
    }

    protected handleError(MethodName: string, error: Response | any) {
        let errMsg: string;
        if (error instanceof Response) {
            const body = error.json() || '';
            const err = error.body || JSON.stringify(body);
            errMsg = `${error.status} - ${error.statusText || ''} ${err}`;
        } else {
            errMsg = error.message ? error.message : error.toString();
        }
        console.log(error + MethodName + " \nPlease contact Administrator \n");
        return Observable.throw("Something went wrong in \n" + MethodName + "  method \n Please contact Administrator \n");
    }

    private UpdateHeaderForAccessToken() {
        if (sessionStorage.accessToken)
            this.headers.set('PARISToken', `Bearer ${sessionStorage.accessToken}`);
    }
}
