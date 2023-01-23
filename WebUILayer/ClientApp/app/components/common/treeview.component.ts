import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions, ITreeState } from 'angular-tree-component';

@Component({
    selector: 'treeview',
    template: require('./treeview.component.html')
})

export class TreeViewComponent  {        
    public expandTreeNodes: boolean = false;    
    @Input('nodes') nodes;
    @Input('nodeIdToExpand') nodeIdToExpand : any;
    @Input('expandTree') expandTree :boolean=false;
    @Input('options') options: ITreeOptions;
    @Input('focused') focused: boolean = true;
    
    @Input('columns') columns;
    @Input('state') state;    
    @Input("treeState") treeState: ITreeState;

    @Output('onClick')
    onClick = new EventEmitter<any>();
    
    @Output('postProcessEvent')
    postProcessEvent = new EventEmitter<any>();
        
    constructor() { }

    onInitialized(tree) {
        if (this.expandTree)
            tree.treeModel.expandAll();
        else if (this.nodeIdToExpand)
        {
            tree.treeModel.getNodeById(this.nodeIdToExpand.trim()).setActiveAndVisible();
            tree.treeModel.getFocusedNode().toggleExpanded();            
        }     
        this.postProcessEvent.emit(tree);
    }

    onClickExpandTree(tree)
    {
        if (this.expandTreeNodes)
            tree.treeModel.expandAll();
        else
            tree.treeModel.collapseAll();
    }
}