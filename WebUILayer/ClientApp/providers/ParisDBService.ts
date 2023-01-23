import { Injectable, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { AuthenticationService } from "./AuthenticationService";
import { BaseService } from "./baseService";

@Injectable()
export class ParisDBService extends BaseService {
   
    constructor(public _http: Http, public aservice: AuthenticationService, @Inject('ORIGIN_URL') originUrl: string) {
        super(_http, aservice, originUrl);
    }

    public DeleteById(param: any, apicontroller: string): Observable<any> {
        return this.DeleteByURLParam(param, apicontroller, "DeleteById");
    }

    public DeleteByEntity(param: any, apicontroller: string): Observable<any> {
        param.Flag = param.flag;
        return this.Delete(param, apicontroller, "DeleteByEntity");
    }

    public DeleteUserPrefernces(param: any, apicontroller: string): Observable<any> {
        return this.Delete(param, apicontroller, "DeleteUserPrefernces");
    }

    public InsertUpdateData(param: any, apicontroller: string): Observable<any> {
        return this.Post(param, apicontroller, 'InsertUpdateDetails');
    }

    public PostData(param: any, apicontroller: string, actionname: string): Observable<any> {
        return this.Post(param, apicontroller, actionname);
    }

    public SearchData(param: any, apicontroller: string): Observable<any> {
        return this.Get(param, apicontroller, "SearchData");
    }

    public SearchDataForDetail(param: any, apicontroller: string): Observable<any> {
        return this.Get(param, apicontroller, "SearchDataForDetail");
    }

    public GetData(param: any, apicontroller: string, actionname: string): Observable<any> {
        return this.Get(param, apicontroller, actionname);
    }

    public GetBlobData(param: any, apicontroller: string, actionname: string): Observable<any> {
        return this.GetBlob(param, apicontroller, actionname);
    }

    public GetDatafromJSONFile(fileURL: string): Observable<any> {
        return this.GetJSON(fileURL);
    }

    public SearchTreeData(param: any, apicontroller: string): Observable<any> {
        return this.Get(param, apicontroller, "SearchTreeData");
    }  
}
