import { Directive, ElementRef, HostListener, AfterContentInit, Renderer2 } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
    selector: 'kendo-numerictextbox',
    providers: [NgModel]
})
export class NumericFocus implements AfterContentInit {

    constructor(private el: ElementRef, private renderer: Renderer2, private ngModel: NgModel) { }

    ngAfterContentInit() {
        this.renderer.listen(this.el.nativeElement.querySelector("input"), "focus", () => {
            this.renderer.addClass(this.el.nativeElement, "state-focused");
        });

        this.renderer.listen(this.el.nativeElement.querySelector("input"), "blur", () => {
            this.renderer.removeClass(this.el.nativeElement, "state-focused");
            setTimeout(() => {
                let val = this.el.nativeElement.querySelector("input").value;
                let data = val ? Number(val.replace(/\$|\,/g, '')) : null;
                this.ngModel.update.emit(data);
            });
        });
    }
}