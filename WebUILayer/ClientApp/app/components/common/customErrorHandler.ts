import { Injectable, ErrorHandler, isDevMode, Inject } from '@angular/core';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";

@Injectable()
export class CustomErrorHandler implements ErrorHandler {
    endPointBaseurl: string;
    headers: Headers;
    options: RequestOptions;

    constructor(public _http: Http, @Inject('ORIGIN_URL') originUrl: string) {
        this.headers = new Headers({
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'Content-Type': 'application/json',
            'Accept': 'q=0.8;application/json;q=0.9',
            'Expires': 'Sat, 01 Jan 2000 00:00:00 GMT',
            'If-Modified-Since': '0',

        });
        this.options = new RequestOptions({ headers: this.headers });
        this.endPointBaseurl = originUrl + '/api/';
    }

    public handleError(error) {
        console.log(error);
        //if (!isDevMode())         
        this.PostData({ errorSource: 'Angular Error Handler', errorDetail: error.message, errorStackTrace: error.stack }, 'SharedServices', 'LogClientError').subscribe(result => { }, errData => { console.log(errData) });
    }

    private handleAPIError(MethodName: string, error: Response | any) {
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

    private PostData(param: any, apicontroller: string, actionname: string): Observable<any> {
        let body = JSON.stringify(param);
        this.options = new RequestOptions({ headers: this.headers });
        return this._http.post(this.endPointBaseurl + apicontroller + '/' + actionname, body, this.options).catch(err => this.handleAPIError("Post - " + apicontroller + "/" + actionname, err));
    }
}