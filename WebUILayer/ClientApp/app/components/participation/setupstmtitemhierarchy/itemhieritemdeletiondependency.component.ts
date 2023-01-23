import { Component, ViewContainerRef, Input, Output, EventEmitter, Router, ViewChild,Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-deletiondependency',
    templateUrl: './itemhieritemdeletiondependency.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItemDeletionDependencyListComponent extends BaseComponent {
    @Input('itemCode') itemCode;
    @Input('stmtItemCode') stmtItemCode;
    @Input('header') header;
    @Input('statementId') statementId;
    @Output('onclickClose') onclickClose = new EventEmitter<any>();
    @ViewChild('pdf') pdf;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService, private render: Renderer2) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.controllerName = 'SetupStmtItemHierarchy';
        this.isLoading = true;
    }

    ngOnInit() {
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchDataForDetail({ statementId: this.statementId, nodeType: 'ItemDeletion', itemCode: this.itemCode, Indicator: 2 }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.itemHierDeletionDependencyEntity;
                this.loadData();
            }
            else {
                this.loadData();
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    private onClickReport() {
        if (this.GridResult)
            this.pdf.saveAs(this.stmtItemCode + ' - ' + this.header + '.pdf');
    }

    private closeDependency() {
        this.onclickClose.emit();
    }

    GridModel = [{ field: 'fullStmtNumber', title: 'Obligation Number', width: 150, filterable: true },
    { field: 'stmtDescription', title: 'Statement Description', width: 200, filterable: true },
    { field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'itemDescription', title: 'Item Description', width: 150, filterable: true },
    { field: 'destination', title: 'Format / Expression', width: 70, filterable: true }];
}