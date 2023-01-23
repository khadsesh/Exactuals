import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Router, Renderer2} from '../angular.component' ;
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { DialogService } from "../kendo.component";

@Component({
    selector: 'stakeholderaddresslist',
    template: require('./stakeholderaddresslist.component.html'),    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeholderAddressListComponent extends BaseComponent {
    public columns = contractGroupSearchGridModel;
    public gridConfig = this.config;
    @Input('StackeholderName') selectedStackeholderName='';
    @Input('StackeholderRoleId') selectedStackeholderRoleId;
    @Output('ondblClickRow')
    ondblClickRow = new EventEmitter<any>();
    @Output('onselRow')
    onselRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnInit() {                
        this.getStkholderAddressList();
    }

    public getStkholderAddressList(): void {
        if (this.selectedStackeholderRoleId) {
            this.fservice.SearchData({ pStkRoleId: this.selectedStackeholderRoleId}, "GetStakeholderAddressList").subscribe(result => {
                if (result.json().message.status) {
                    this.GridResult = result.json().entityList;
                    this.loadData();
                    this.isLoading = false;
                }
                else {
                    this.isLoading = false;
                    this.showToastrMessage(UserMessages.StakeholderAddressSelectionError, '', ToasterType.Info);
                }
            },
                errData => { this.isLoading = false; });
        }
        else {
            this.isLoading = false;
            this.showToastrMessage(UserMessages.StakeholderAddressSelectionError, '', ToasterType.Info);
        }        
    }

    onSelectrow(e) {
        this.onselRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickRow.emit(e);
    }

}
export class Entity {
    contractGroupName: string;
    contractGroupId: number;
}
export const contractGroupSearchGridModel = [   
    {
        field: 'address',
        title: 'Address',
        width: 300,
        filterable: false
    }];