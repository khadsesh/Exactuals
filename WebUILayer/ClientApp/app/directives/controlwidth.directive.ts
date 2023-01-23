import { Directive, HostListener, NgZone } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
    selector: 'split-area'
})
export class ControlWidth {
    public small: number = 400;
    public medium: number = 700;
    constructor(private ngZone: NgZone) { }

    splitResize() {
        this.ngZone.runOutsideAngular(() => {
            let x = document.querySelectorAll("split-area");
            for (let i = 0; i < x.length; i++) {
                if (x[i].clientWidth <= this.small) {
                    if (x[i].classList.contains("md"))
                        x[i].classList.remove("md");
                    x[i].classList.add("sm");
                }
                else if (x[i].clientWidth > this.small && x[i].clientWidth < this.medium) {
                    if (x[i].classList.contains("sm"))
                        x[i].classList.remove("sm");
                    x[i].classList.add("md");
                }
                else {
                    x[i].setAttribute("class", "");
                }
            }
        });
    }
}