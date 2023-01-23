import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType, TreeNode } from '../common/constants';
import { GlobalSettings } from "../../config/global-settings";
import { TerritoryCodesComponent } from "../common/territorycodes.component";

@Component({
    selector: 'territorycodesearch',
    template: require('./territorycodesearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    },
    styles: [`>>> .node-content-wrapper tree-node-content > span
    {
display:inline-block;
    }`]
})

export class TerritoryCodeSearchComponent extends BaseComponent {
    @Input("selectedNode")
    selectedNode: TreeNode;

    @Input('calledFromFlyOff') calledFromFlyOff;

    @Output("onDestinationNodeClick")
    onDestinationNodeClick = new EventEmitter<any>();

    @Output("onDestinationRootNodeSelected")
    onDestinationRootNodeSelected = new EventEmitter<any>();

    @ViewChild(TerritoryCodesComponent) territoryCodesComponent;
    @ViewChild('tcsInnerElem') tcsInnerElement: ElementRef;

    showDetail: boolean = false;
    addEvent: boolean = true;

    constructor(private fservice: FlyOffSearchService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        setTimeout(() => {
            this.tcsTreeResize();
        });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.territoryCodesComponent.treeViewHeight = this.setTreeViewHeight(100);
        });
    }

    onWindowResize(event) {
        this.tcsTreeResize();
    }

    public tcsTreeResize() {
        const tcsHeight = this.render.parentNode(this.tcsInnerElement.nativeElement.parentElement);
        this.splitHeight = tcsHeight.offsetHeight - 20;
    }

    public onTreeNodeClick(node: TreeNode) {
        this.getFinancialTblsTerritoryDetail({ TerritoryCode: node.currentNode });
        this.onDestinationNodeClick.emit(node);
        this.panSize = 80;
        this.setTreeScrollPosition();
    }

    public onTerritoryTypeSelected(value) {
        this.onDestinationRootNodeSelected.emit(value);        
    }

    private getFinancialTblsTerritoryDetail(searchTerritoryCodeModel) {
        this.isLoading = true;
        this.fservice.SearchTerritoryCodesDetail(searchTerritoryCodeModel).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.showDetail = true;
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public setTreeScrollPosition() {
        function nodeClicked(e) {
            setTimeout(() => {
                if (e.target == document.querySelector(".node-content-wrapper-focused  span"))
                    e.target.closest(".node-content-wrapper-focused").scrollIntoView({ block: "start", inline: "start" });
            }, 100);
        }
        if (this.addEvent)
            document.addEventListener("click", nodeClicked, false);
        else
            document.removeEventListener("click", nodeClicked, false);
    }

    ngOnDestroy() {
        this.addEvent = false;
        this.setTreeScrollPosition();
    }
}

export class Entity {
    territoryCode: string;
    territoryName: string;
    territoryTypeCode: string;
    languageCode: string
    validBeginingDate: string;
    validEndDate: string;
}