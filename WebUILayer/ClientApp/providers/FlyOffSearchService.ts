import { Injectable, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Http, Headers, URLSearchParams, QueryEncoder, RequestOptions } from '@angular/http';
import { Observable } from "rxjs/Observable";
import 'rxjs/add/observable/throw';
import 'rxjs/add/operator/catch';
import { AuthenticationService } from "./AuthenticationService";
import { BaseService } from "./baseService";

@Injectable()
export class FlyOffSearchService extends BaseService {

    constructor(public _http: Http, public aservice: AuthenticationService, @Inject('ORIGIN_URL') originUrl: string) {
        super(_http, aservice, originUrl);
    }

    public SearchSupervisor(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchSupervisor");
    }

    public SearchContractGroup(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchContractGroup");
    };

    public SearchContract(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchContract");
    };

    public SearchStakeHolder(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchStakeHolder");
    };

    public SearchGLItem(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchGLItem");
    }

    public GetSecurityWindowList(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "GetSecurityWindowList");
    }

    public SearchCalendar(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchCalendarDetails");
    }

    public SearchTerritoryCodes(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchTerritoryCodes");
    }

    public SearchTerritoryCodesDetail(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchTerritoryCodesDetail");
    }

    public SearchRevenueExpenseProductType(param: any, actionName: string): Observable<any> {
        return this.Get(param, "FlyOffSearch", actionName);
    }

    public SearchDataSource(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchDataSource");
    }

    public GetSourceStatusDetail(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "GetSourceStatusDetail");
    }

    public SearchData(param: any, actionName: string): Observable<any> {
        return this.Get(param, "FlyOffSearch", actionName);
    }

    public SearchGLItemDataStaging(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "SearchGLItemDataStaging");
    }

    public GetPayeeList(param: any): Observable<any> {
        return this.Get(param, "FlyOffSearch", "GetPayeeList");
    }
}