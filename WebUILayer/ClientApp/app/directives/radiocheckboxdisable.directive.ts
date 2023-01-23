import { Directive, ElementRef } from '@angular/core';

@Directive({
    selector: 'label.control.control-radio,label.control.control-checkbox'
})
export class DisableRadioCheckbox {
    constructor(private el: ElementRef) {
    }

    ngAfterContentInit() {
        if (this.el.nativeElement.querySelector('input') != null && (this.el.nativeElement.querySelector('input').hasAttribute('disabled') || this.el.nativeElement.querySelector('input').hasAttribute('ng-reflect-is-disabled'))) {
            const newSpan = document.createElement("SPAN");
            newSpan.appendChild(document.createTextNode(this.el.nativeElement.innerText.replace("*", "")));
            this.el.nativeElement.replaceChild(newSpan, this.el.nativeElement.childNodes[0]);
            this.el.nativeElement.insertBefore(this.el.nativeElement.querySelector("input"), this.el.nativeElement.childNodes[0]);
        }
    }
}