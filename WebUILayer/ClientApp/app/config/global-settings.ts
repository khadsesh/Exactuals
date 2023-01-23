
import { Observable } from 'rxjs/Observable';
import { ButtonPanelAccess } from '../components/common/base.component';

export class GlobalSettings {

    // Our monitored shared global value
    // An Observable object that other components will subscribe to if they want
    // updates
    public globalValue$: Observable<string>;
    public isLogout: boolean = true;
    public showMenu: boolean = false;
    public LoggedInuser: string = "";
    public winTagId: string = "";
    public winTagDesc: string = "";
    public screenNotInUse: boolean = false;
    public mySelections: UserSelection = new UserSelection();
    public currentScreen: DefaultScreen = new DefaultScreen();
    public savedDefaultScreen: DefaultScreen = new DefaultScreen();
    public routeWinIdMapping: Array<RouteLinkWinIdMapping> = new Array<RouteLinkWinIdMapping>();
    public setupRoutId: number = 0;
    public adminSecuritySelectedAppId: number = 0;
    public adminSecuritySelectedRoleId: number = 0;
    public selectedModuleAppIdFromLandingPage: number = 0;
    public selectedModuleName: string;
    public dataStagingUserSelection: UserSelectionDataStaging = new UserSelectionDataStaging();
    public isSearchReset: boolean = false;    
    public closeBtnMain;
    public countPopOverArr: any = [];
    // And here we'll shoot updates from.
    private observer: any; // I don't know the proper type for this.


    constructor() {
        this.globalValue$ = new Observable(observer => this.observer = observer);
    }

    // When a component wants to update the value, come in here.
    public updateValue(value) {

        // just retransmit the value. Alternatively you can check if it matches one
        // of desired values, if the caller has the correct authorization or similar.
        // We also need to check if there _is_ an observer. If nobody subscribed to
        // the observable, the observer would not exist and this would error out.
        if (this.observer) {

            this.observer.next(value);
        }
    }
}

export class UserSelection {
    public ProductdetailControllerURL: string;
    public ProductId: number;
    public ProductTitle: string;
    public MPMNumber: string;
    public StakeHolderName: string;
    public StakeHolderId: number;
    public StakeHolderRoleId: number;
}
export class DefaultScreen {
    public parentIndex: number = 0;
    public routelink: string = '';
    public nextWindowIdEncrypted: string = '';
}

export class RouteLinkWinIdMapping {
    public routeLink: string;
    public winid: number;
    public winidencrypted: string;
    public buttonpanelaccess: ButtonPanelAccess;
    public pageName: string;
}

export class UserSelectionDataStaging {
    public SourceCode: string;
    public calculateSourceCode: string = "";
    public sourceScheduleHeader: string = "";
    public sourceLayoutHeader: string = "";
    public sourceLayoutSequence: string = "";
    public sourceEffectiveDate: string = "";
    public sourceCode: string = "";
    public feederSystemCode: string = "";
    public calendarSourceCode: string = "";
    public calendarSourceDescription: string;
    public licenseSourceCode: string;
    public mappingtabler2mfeederSystem: string = "";
    public mappingtablesterritoryfeederSystem: string = "";
    public PeriodEndDate: Date;
    public parentChildSharedVariables: any;
    public tableIndicator: string;
    public scheduleDateValue: number;
    public scheduleDateAbbr: number;
    public scheduleDateTime: string;
    public sortType: string;
    public measureType: string;
    public revenueExpProductSelection: any;   
    public territoryGroupType: string;
    public territoryEffectiveDate: Date;
}