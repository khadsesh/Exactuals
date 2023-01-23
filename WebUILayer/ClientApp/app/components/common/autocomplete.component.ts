import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, OnInit, ViewChild, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { AutoCompleteModule, DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { ItemData } from '../common/base.component';
import { Directive, ElementRef, AfterViewChecked, Renderer, SimpleChanges } from '@angular/core';

@Component({
    selector: 'autocompletelist',
    template: require('./autocomplete.component.html')
})
export class AutocompleteListComponent {
    @HostBinding('class.state-focused') valid: boolean;
    @ViewChild("autocomplete") public autocomplete: any;
    public data: Array<string>;
    public dataSource: Array<ItemData>;
    @Input()
    public showsuggestion: boolean = true;
    @Input()
    public manupulateValueOnChange: boolean = true;
    @Input()
    public isfilterable: boolean = false;
    @Input()
    public AutodataSource: Array<ItemData> = [{ itemData: "--Select--", itemValue: "0" }];
    @Input()
    public selectedValue: string;
    @Input()
    public placeholderText: string;
    @Input()
    public istoggle: boolean = false;
    @Input()
    public Disabled: boolean = false;
    @Input()
    public listHeightInput: number = 200;
    @Input()
    public suggest: boolean = true;
    @Input()
    public AutoReset: boolean = false;
    @Input()
    public required: boolean = false;
    @Input()
    public maxTextLength: number;
    @Output('onFilter')
    onFilter = new EventEmitter<any>();
    @Output('onValueChange')
    onValueChange = new EventEmitter<any>();
    @Output('onFocus')
    onFocus = new EventEmitter<any>();
    @Output('onBlur')
    onBlur = new EventEmitter<any>();
    @Output('onClick')
    onClick = new EventEmitter<any>();

    constructor(public el: ElementRef, public renderer: Renderer) {
    }

    ngOnInit() {
        if (this.el.nativeElement.hasAttribute("required"))
            this.required = true;
    }

    ngAfterViewInit() {
        if (this.maxTextLength)
            this.autocomplete.searchbar.input.nativeElement.setAttribute('maxlength', this.maxTextLength);
    }

    handleFilter(value) {
        this.onFilter.emit(value);
    }

    handleValueChange(value) {
        if (this.manupulateValueOnChange && value) {
            var index = (this.AutodataSource && this.AutodataSource.length > 0) ? this.AutodataSource.findIndex(i => i.itemData.toLowerCase() === value.toLowerCase()) : -1;
            var itemvalue = index > -1 ? this.AutodataSource[index].itemValue : "";
            this.onValueChange.emit(itemvalue);
        }
        else
            this.onValueChange.emit(value);
    }

    handleFocus() {
        this.autocomplete.toggle(this.istoggle);
        this.autocomplete.searchBarChange(this.autocomplete.value);
        this.valid = true;
        this.onFocus.emit();
        if (this.autocomplete.value.length)
            setTimeout(() => { this.autocomplete.searchbar.setInputSelection(0, this.autocomplete.value.length); });
    }

    handleBlur() {
        this.valid = false;
        this.onBlur.emit();
    }

    handleClick(value: any) {
        this.autocomplete.toggle(this.istoggle);
        this.onClick.emit(value);
    }

    ngOnChanges(changes: SimpleChanges) {
        if (this.AutoReset && (changes != null && changes.selectedValue != null && changes.selectedValue.currentValue == null))
            this.autocomplete.suggestedText = this.autocomplete.text = this.autocomplete._modelValue = this.autocomplete._previousValue = this.autocomplete._value = null;
    }
}