import { Injectable, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { GlobalSettings } from '../app/config/global-settings';

@Injectable()
export class NotificationService {

    endPointBaseurl: string;
    headers: Headers;
    options: RequestOptions;

    constructor(private _http: Http, private globalSettings: GlobalSettings, @Inject('ORIGIN_URL') originUrl: string) {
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

    public InsertUpdateData(param: any, apicontroller: string): Observable<any> {
        let body = JSON.stringify(param);
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        let tst: any;
        tst = this._http.post(this.endPointBaseurl + apicontroller + '/SaveNotification', body, this.options).catch(err => this.handleError("Search Data", err));
        return tst;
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
        return Observable.throw("Something went wrong in \n" + MethodName + "  method \n Please contact Administrator \n");
    }

    public GetReportList(): Observable<any> {
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers });
        let tst: any;
        tst = this._http.get(this.endPointBaseurl + 'Notification/ReadNotification', this.options).catch(err => this.handleError("Search Data", err));
        return tst;

    }

    public GetNotificationsToDisplay(): Observable<any> {
        this.options = new RequestOptions({ headers: this.headers });
        let tst: any;
        tst = this._http.get(this.endPointBaseurl + 'Notification/GetNotificationsToDisplay', this.options).catch(err => this.handleError("GetNotificationsToDisplay", err));
        return tst;
    }

    private UpdateHeaderForAccessToken() {
        if (sessionStorage.accessToken)
            this.headers.set('PARISToken', `Bearer ${sessionStorage.accessToken}`);
    }
}