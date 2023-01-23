import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
    selector: 'input[type="text"],input[type="password"],input[type="number"],input[type="text"][ngModel]',
    providers: [NgModel]
})
export class InputFocusedDirective implements OnInit {
    constructor(private el: ElementRef, private renderer: Renderer2, private ngModel: NgModel) { }

    ngOnInit() {
        const clearInputBtn = document.createElement('i');
        clearInputBtn.className += " k-icon k-clear-value k-i-close btn-input-clear";
        this.renderer.listen(clearInputBtn, 'click', () => {
            this.el.nativeElement.value = "";
            this.ngModel.update.emit(null);
        });
        if (!this.el.nativeElement.parentElement.classList.contains("data-clear-button")) {
            this.renderer.appendChild(this.el.nativeElement.parentElement, clearInputBtn);
        }
        var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        if (isChrome)
            this.renderer.setAttribute(this.el.nativeElement, "autocomplete", "autocomplete");
        else
            this.renderer.setAttribute(this.el.nativeElement, "autocomplete", "off");
    }

    @HostListener('focus') onFocus() {
        this.el.nativeElement.select();
    }
}