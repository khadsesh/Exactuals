import { Directive, ElementRef, AfterContentInit, Renderer2, Input } from '@angular/core';

@Directive({
    selector: 'kendo-numerictextbox,autocompletelist,datepicker'
})
export class DisableDirective implements AfterContentInit {
    public observer: any;
    @Input() isDirectiveDisable: boolean = true;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngAfterContentInit() {
        if (this.isDirectiveDisable) {
            const span = this.renderer.createElement("span");
            this.renderer.addClass(span, "disabled-ctrl");
            this.renderer.appendChild(this.el.nativeElement.querySelector("input").parentElement, span);

            var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
            if (isChrome)
                this.renderer.setAttribute(this.el.nativeElement.querySelector("input"), "autocomplete", "autocomplete");
        }
    }
}