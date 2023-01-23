import { Component, Input, HostBinding, ElementRef, Renderer2, ViewChild } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { DialogRef, DialogContentBase } from '@progress/kendo-angular-dialog';
import { Observable } from "rxjs/rx";
import * as Rx from 'rxjs/Rx';

@Component({
    selector: 'message-content',
    templateUrl: 'message.component.html',
    animations: [
        trigger('slideToggle', [
            state('inactive', style({
                height: '0px',
                overflow: 'hidden'
            })),
            state('active', style({
                height: '*',
                overflow: 'visible'
            })),
            transition('inactive => active', animate('200ms')),
            transition('active => inactive', animate('200ms'))
        ])
    ],
    styles: [`
:host ::ng-deep .cust-modal-dlg
{
    padding: 10px 5px;
    margin:0px;
}
.dlg-draggable 
{
top:3px;
}
`]
})

export class MessageComponent extends DialogContentBase {
    @Input() public message: string;
    @Input() public userMessages: Array<string>;
    @Input() public title: string = "Application Message(s) / Warning(s)";
    @Input() public templateType: string = "info";
    public state = 'inactive';
    @ViewChild('myHandle') myHandleElem: ElementRef;

    constructor(private el: ElementRef, private renderer: Renderer2, public dialog: DialogRef) {
        super(dialog);
    }

    public toggleState() {
        this.state = this.state === 'active' ? 'inactive' : 'active';
    }

    ngOnInit() {
        let obs = Rx.Observable.interval(10).take(1);
        obs.subscribe(() => {
            this.renderer.addClass(this.el.nativeElement.closest(".k-content"), "pad0");
            this.dragElement(this.myHandleElem.nativeElement.closest(".k-dialog-wrapper"));
        });
    }

    public dragElement(elmnt) {
        var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        this.myHandleElem.nativeElement.onmousedown = dragMouseDown;

        function dragMouseDown(e) {
            e = e || window.event;
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e = e || window.event;
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
            elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }
}