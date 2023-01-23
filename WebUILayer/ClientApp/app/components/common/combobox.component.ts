import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { ComboBoxModule, ComboBoxComponent } from '@progress/kendo-angular-dropdowns';
import { ItemData } from '../common/base.component';
import { Directive, ElementRef, AfterViewChecked, Renderer } from '@angular/core';

@Component({
    selector: 'combobox',
    template: require('./combobox.component.html'),
    styles: ['.disabled { pointer-events:none;opacity:0.6;}', '.grayout {opacity:0.6;}'],
    encapsulation: ViewEncapsulation.None
})
export class ComboboxComponent {
    @ViewChild(ComboBoxComponent) public comboBoxComponent: ComboBoxComponent;
    @Input()
    public dataSource: any;

    @Input()
    public selectedItem: Array<any>;

    @Input()
    public itemListForCustomColor: Array<any>;

    @Input()
    public changeItemColour: boolean = false;

    @Input()
    public disableItem: boolean = false;

    @Input()
    public textFieldName: string;

    @Input()
    public valueFieldName: string;

    @Input()
    public disabled: boolean = false;

    @Output('onValueChange')
    onValueChange = new EventEmitter<any>();

    @Output('onClick')
    onClick = new EventEmitter<any>();

    @Output('onBlur')
    onBlur = new EventEmitter<any>();

    @Output('onFocus')
    onFocus = new EventEmitter<any>();

    constructor(public el: ElementRef, public renderer: Renderer) { }

    handleValueChange(value) {
        this.onValueChange.emit(value);
    }
    handleClick(value: any) {
        this.onClick.emit(value);
    }
    
    public handleBlur() {
        this.onBlur.emit();
    }

    onOpen(e) {
        if (this.changeItemColour || this.disableItem) {
            var classToAdd = this.disableItem ? 'disabled' : 'grayout';
            let liArr;
            setTimeout(() => {
                liArr = Array.from(document.getElementsByClassName("k-item"));
                this.itemListForCustomColor.forEach(d => {
                    let index = liArr.findIndex(function (element) { return element.innerText.trim() == d.trim() });
                    if (index > -1)
                        liArr[index].classList.add(classToAdd);
                });
            })
        }
    }
}