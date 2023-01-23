import { Component, Directive, Renderer, HostListener, ElementRef } from '@angular/core';

@Directive({
    selector: "[boxResizer]"
})
export class boxResizerDirective {
    public temp: boolean = false; 
    constructor(private el: ElementRef, private renderer: Renderer) {
    }

    @HostListener('mouseover') onMouseOver() {
        let elem = this.el.nativeElement;
        if (!this.temp) {
            this.renderer.setElementAttribute(elem, "data-tooltip-bottom", "Double click to maximize this Panel");
        }
        else {
            this.renderer.setElementAttribute(elem, "data-tooltip-bottom", "Double click to restore this Panel");
        }
    }

    @HostListener('dblclick') onDblClick() {
        let elem = this.el.nativeElement;
        if (this.temp == false) {
            this.renderer.setElementClass(elem.parentElement, "box-zoom", true);
            this.temp = true;
        }
        else {
            this.renderer.setElementClass(elem.parentElement, "box-zoom", false);
            this.temp = false;
        }
    }
}   