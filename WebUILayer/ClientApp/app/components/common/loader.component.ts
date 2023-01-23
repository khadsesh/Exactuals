import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'loader',
    template: require('./loader.component.html'),
    styles: [require('./loader.component.css')]
})

export class LoaderComponent {
    @Output() loaderActivator = new EventEmitter<boolean>();

    public loaderClose() {
        this.loaderActivator.emit(false);
    }
}

