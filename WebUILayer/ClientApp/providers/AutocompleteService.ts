import { Injectable, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { GlobalSettings } from '../app/config/global-settings';

@Injectable()
export class AutocompleteService {
    endPointBaseurl: string;
    headers: Headers;
    options: RequestOptions;
    apicontroller: string;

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
        this.endPointBaseurl = originUrl;
    }

    public GetListItemData(param: any, actionname: string): Observable<any> {
        let params: URLSearchParams = new URLSearchParams();
        for (var key in param) {
            if (param.hasOwnProperty(key)) {
                let val = param[key];
                params.set(key, val);
            }
        }
        this.UpdateHeaderForAccessToken();
        this.options = new RequestOptions({ headers: this.headers, search: params });
        return this._http.get(this.endPointBaseurl + '/api/AutoComplete/' + actionname, this.options).catch(err => this.handleError("Auto Complete Data - AutoComplete/" + actionname, err));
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
