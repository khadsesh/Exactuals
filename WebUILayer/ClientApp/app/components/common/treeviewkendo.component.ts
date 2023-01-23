import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, Renderer2, NgZone, AfterViewChecked,ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/fromEvent';
import { Subscription } from 'rxjs/Subscription';
import { SelectableSettings, CheckableSettings } from '@progress/kendo-angular-treeview';
import { Subject } from "rxjs/Subject";
import { MenuItems } from "./contextmenu.component";
import { wordInitials } from './custompipe';
import { nodeList, UserMessages } from './constants';
const is = (displayName: string, nodecode: string) => new RegExp('\\b' + nodecode + '\\b').test(displayName);
import { DialogModule, DialogService, DialogRef, DialogCloseResult, DialogResult } from '@progress/kendo-angular-dialog';
import { MessageComponent } from "./message.component";

@Component({
    selector: 'treeviewkendo',
    template: require('./treeviewkendo.component.html'),
    styleUrls: ['./treeviewkendo.component.css'],
    encapsulation: ViewEncapsulation.None
})


export class TreeViewKendoComponent {

    public selectionSettings: SelectableSettings = { mode: 'single' };
    @Input('isContextMenu') isContextMenu: boolean = true;
    public offset: any;
    public clicks = 0;
    private timerInstance: any;

    private helpContent: any = {
        title: "Right click with shortcuts",
        content: ["Right click with shortcuts on Tree and Grid provides easy accessibility to the business user to perform an action w.r.t. to the selected tree node or grid row.", "Shortcuts are given to all the important menu items on right click panel of Tree / Grid respectively.", "Shortcuts will be applicable if the logged in user has permission to perform the respective action, otherwise the shortcut key for the menu item will disabled and hence shortcut key will not work."],
        videoUrl: "/dist/Shortcuts.mp4"
    }

    @Input('menuItems') menuItems: Array<MenuItems>;

    @Input('treeNodes') treeNodes;
    @Input('config') config;
    @Input('expandedNodeKeys') expandedNodeKeys: any[] = [];
    @Input('checkedNodeKeys') checkedNodeKeys: any[] = [];
    @Input('selectedNodeKeys') selectedNodeKeys: any[] = [];
    @Input('disabledKeys') disabledKeys: any[] = [];

    @Input('expandAllTreeNode') expandAllTreeNode: boolean = true;
    @Input('selectAllTreeNode') selectAllTreeNode: boolean = false;
    @Input('requireSelectAll') requireSelectAll: boolean = false;
    @Input('checkableSetting') checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: true,
        checkParents: false,
        mode: 'multiple'
    };
    @Input('isDashed') isDashed: boolean = false;

    @Output('onSelectNode')
    onSelectNode = new EventEmitter<any>();

    @Output('ondblClickNode')
    ondblClickNode = new EventEmitter<any>();

    @Output('onExpandNode')
    onExpandNode = new EventEmitter<any>();

    @Output('onCheckBoxClick')
    onCheckBoxClick = new EventEmitter<any>();

    @Output('onExpandAllNodeClick')
    onExpandAllNodeChange = new EventEmitter<any>();

    @Output('onSelectAllNodeClick')
    onSelectAllNodeClick = new EventEmitter<any>();

    @Output('oncheckedKeysChange')
    oncheckedKeysChange = new EventEmitter<any>();

    @Output('onMenuItemclicked')
    onMenuItemclicked = new EventEmitter<any>();

    @Output('onsetNodeColor')
    onsetNodeColor = new EventEmitter<any>();

    private cellClickSource = new Subject<any>();
    public cellClick = this.cellClickSource.asObservable();

    constructor(public dialogService: DialogService, public el: ElementRef) {
    }

    ngAfterViewInit() {
        if (document.querySelector(".k-item"))
            document.querySelector(".k-item").classList.add("first");
    }

    public handleSelection(e: any): void {
        this.clicks++;
        e.selectedNodeElem = this.el.nativeElement.querySelector(".k-state-selected");
        if (this.clicks == 1) {
            clearTimeout(this.timerInstance);
            this.timerInstance = setTimeout(() => {
                if (this.clicks == 1) {
                    this.onSelectNode.emit(e);
                } else {
                    this.ondblClickNode.emit(e);
                }
                this.clicks = 0;
            }, 300);
        }
    }

    public handleExpand(e: any): void {
        this.expandAllTreeNode = false;
        this.onExpandNode.emit(e);
    }

    public handleChecking(e: any) {
        this.onCheckBoxClick.emit();
    }

    public onClickExpandAllTreeNode() {
        this.onExpandAllNodeChange.emit(this.expandAllTreeNode);
    }

    public onClickSelectAllTreeNode() {
        this.onSelectAllNodeClick.emit(this.selectAllTreeNode);
    }

    public get checkableSettings(): CheckableSettings {
        return this.checkableSetting;
    }

    public handelcheckedKeysChange(e) {
        this.oncheckedKeysChange.emit(e);
    }

    public onRightClick(event) {
        if (this.selectedNodeKeys)
            this.cellClickSource.next({ column: this.config.ParentIdField, dataItem: this.selectedNodeKeys, type: 'contextmenu', originalEvent: event });
        else {
            this.showMessage("Please select the node before right click");
            event.preventDefault();
        }
    }

    public onMenuItemClicked(e) {
        this.onMenuItemclicked.emit(e);
    }

    public setInitialNodeColor(nodeDescription: string): any {
        let nodeColor = nodeList.find(i => i.nodeDesc.toUpperCase() == nodeDescription.toUpperCase()) ? nodeList.find(i => i.nodeDesc.toUpperCase() == nodeDescription.toUpperCase()).nodeColor : null;
        return nodeColor ? nodeColor : '#ddc5e7';
    }

    public setNodeColor(e): any {
        this.onsetNodeColor.emit(e);
        return e.nodeForeColor;
    }

    private showMessage(content: string, title: string = UserMessages.showMessageTitle, userMessages: Array<string> = null): Observable<DialogResult> {
        const dialog: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        const messageInfo = dialog.content.instance;
        messageInfo.message = content;
        messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
        return dialog.result;
    }
}


