import { Directive, ElementRef, Input, Renderer, OnInit, } from '@angular/core';
@Directive({ selector: '[setAutoFocus]' })
export class AuotFocusDirective implements OnInit  {
    constructor(public el: ElementRef, public renderer: Renderer) { }
    @Input('setAutoFocus') isFocused: boolean;
    ngOnInit() {
        if (this.isFocused) {
            this.renderer.invokeElementMethod(this.el.nativeElement, 'focus', []);
        }        
    }
}
