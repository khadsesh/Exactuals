import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, Renderer2 } from '../../angular.component';
import { BaseComponent, ButtonPanelAccess, } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult, State } from "../../kendo.component";
import { ApiActionName, UserMessages, GridSelectionMode } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'productdetail-copysetup',
    templateUrl: './productdetailcopysetup.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)',
        '(click)': 'autoResizeDataContainers()'
    }
})
export class ProductDetailCopySetupComponent extends BaseComponent {
    @Input('guildUserDetail') guildUserDetail;
    @Input('productId') productId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    public mySelectionG: any = [];
    public mySelectionE: any = [];
    GridResultCustomG: any;
    GridResultCustomE: any;
    public gridDataCustomG: GridDataResult;
    public gridDataCustomE: GridDataResult;
    customGridConfigG: any;
    customGridConfigE: any;
    public stateG: State = { skip: 0, take: 20 };
    public stateE: State = { skip: 0, take: 20 };
    
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.controllerName = "SetupProductCopySetup";
        this.entity = new Entity();
        this.searchModel = [];
        this.customGridConfigG = this.cloneGridConfig();
        this.customGridConfigE = this.cloneGridConfig();
    }

    ngOnInit() {
        this.actualButtonPanelMatrix = new ButtonPanelAccess();
        this.customGridConfigG.selectable = GridSelectionMode.Multiple;
        this.customGridConfigE.selectable = GridSelectionMode.Multiple;
        this.service.SearchDataForDetail({ ProductId: this.productId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.GridResultCustomG = this.entity.setupProductCopySetupGuildList;
                this.gridDataCustomG = this.loadDataCustom(this.GridResultCustomG);
                this.GridResultCustomE = this.entity.setupProductCopySetupEpisodeList;
                this.gridDataCustomE = this.loadDataCustom(this.GridResultCustomE);
                this.setIndicators();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(120);
    }

    public resizeFlyOffSearch(extraPadd) {
        setTimeout(() => {
            if (this.topResultDlgCtrlElem != undefined) {
                const prntH = this.renderer.parentNode(this.topResultDlgCtrlElem.nativeElement);
                this.customGridConfigG.height = (prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + extraPadd)) * 0.40;
                this.customGridConfigE.height = (prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + extraPadd)) * 0.60;
                this.config.height = (prntH.offsetHeight - this.topResultDlgCtrlElem.nativeElement.offsetHeight - 27);
            }
        }, 100);
    }

    public onMultiselectE(selectedItems) {
        this.mySelectionE = selectedItems;
    }

    public onMultiselectG(selectedItems) {
        this.mySelectionG = selectedItems;
    }

    public setIndicators() {
        this.mySelectionG = [];
        this.mySelectionE = [];
        let j: number = 0;
        for (var i = 1; i <= this.GridResultCustomG.length; i++) {
            if (this.GridResultCustomG[i - 1].gselectedIndicator == true) {
                j++;
                this.mySelectionG[j] = this.GridResultCustomG[i - 1];
            }
        }
        j = 0;
        for (var i = 1; i <= this.GridResultCustomE.length; i++) {
            if (this.GridResultCustomE[i - 1].eselectedIndicator == true) {
                j++;
                this.mySelectionE[j] = this.GridResultCustomE[i - 1];
            }
        }
        this.autoResizeDataContainers();
    }

    public postLoadGridData() {
        this.gridDataCustomG = null;
        this.gridDataCustomE = null
    }

    public onClickSave() {
        if (this.mySelectionG.length == 0) {
            this.showMessage('Please select at least one Guild', UserMessages.showMessageTitle);
            return false;
        }
        else if (this.mySelectionE.length == 0) {
            this.showMessage('Please select at least one Product', UserMessages.showMessageTitle);
            return false;
        }
        else {
            this.entity = new Entity();
            this.entity.productId = this.productId;
            for (var i = 0; i < this.mySelectionG.length; i++)
                this.entity.guildString += this.mySelectionG[i].guildStkRoleId + '~';
            for (var i = 0; i < this.mySelectionE.length; i++)
                this.entity.productString += this.mySelectionE[i].productId + '~';
            this.getGridData(this.entity);
        }
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    public onClickBack() {
        this.gridData = null;
        this.GridResult = null;
        this.isLoading = true;
        this.service.SearchDataForDetail({ ProductId: this.productId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.GridResultCustomG = this.entity.setupProductCopySetupGuildList;
                this.gridDataCustomG = this.loadDataCustom(this.GridResultCustomG);
                this.GridResultCustomE = this.entity.setupProductCopySetupEpisodeList;
                this.gridDataCustomE = this.loadDataCustom(this.GridResultCustomE);
                this.setIndicators();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    GridModelE = [
        { field: 'episodeNumber', title: 'Episode #', width: 80, filterable: true, },
        { field: 'seasonTitle', title: 'Season Title', width: 150, filterable: true, },
        { field: 'episodeTitle', title: 'Title', width: 150 },
        { field: 'photoBeginDate', title: 'Photo Date', width: 60 }];

    GridModelG = [{ field: 'guildName', title: 'Guild', width: 800, filterable: true }];

    GridModel = [{ field: 'productTitle', title: 'Episode', width: 120, filterable: true },
    { field: 'guild', title: 'Guild', width: 50, filterable: true },
    { field: 'status', title: 'Status', width: 200, filterable: true }];
}

class Entity {
    guildString: string = '';
    productString: string = '';
    productId: string = '';
}