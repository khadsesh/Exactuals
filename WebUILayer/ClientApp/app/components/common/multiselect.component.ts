import { Component, Input, Output, ViewEncapsulation, AfterViewInit, EventEmitter, ViewChild, ElementRef, Renderer, HostBinding } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule, MultiSelectComponent } from '@progress/kendo-angular-dropdowns';

@Component({
    selector: 'multiselect',
    template: require('./multiselect.component.html'),
    styles: [
        `
    >>> .k-multiselect-checkbox {
      pointer-events: none;
    }
  `]
})

export class MultiselectComponent {
    @HostBinding('class.state-focused') valid: boolean;

    @ViewChild(MultiSelectComponent) multiselect: MultiSelectComponent;

    @Input()
    public dataSource: Array<{ itemData: string, itemValue: number }> = [{ itemData: "--Select--", itemValue: 0 }];

    @Input()
    public selectedValues: Array<{ itemData: string, itemValue: number }>;

    @Input()
    public placeholderText: string;

    @Input()
    public Disabled: boolean = false;

    @Input('selectAll') selectAll: boolean = false;     

    @Output('OnSelectionChange')
    OnSelectionChange = new EventEmitter<any>();

    @Output('OnValueChange')
    OnValueChange = new EventEmitter<any>();

    @Output('onBlur')
    onBlur = new EventEmitter<any>();
    public isChecked = false;

    constructor(public el: ElementRef, public renderer: Renderer) { }

    public handleSelection(selectedValues) {
        this.selectedValues = selectedValues;
        this.OnSelectionChange.emit(selectedValues);
    }
    public valueChange(selectedValue) {
        this.selectedValues = selectedValue;
        this.isChecked = this.selectedValues.length === this.dataSource.length;
        this.OnValueChange.emit(selectedValue);
    }

    public handleBlur() {
        if (this.GetValueLength() == 0)
            this.AddFocusClass(false);
        this.onBlur.emit();
        this.valid = false;
    }

    handleFocus() {
        this.AddFocusClass(true);
        this.valid = true;
    }

    close() {
        if (this.GetValueLength() == 0)
            this.AddFocusClass(false);
    }

    ngAfterViewChecked() {
        if (this.GetValueLength() > 0)
            this.AddFocusClass(true);
    }

    private AddFocusClass(flag: boolean): void {
        this.renderer.setElementClass(this.multiselect.searchbar.input.nativeElement.parentElement.parentElement.parentElement.parentElement.parentElement, 'focused', flag);
    }

    private GetValueLength(): number {
        if (this.selectedValues != null || this.selectedValues != undefined)
            return this.selectedValues.length;
        else
            return 0;
    }    

    public get toggleAllText() {
        return this.isChecked ? 'Deselect All' : 'Select All';
    }

    public isItemSelected(item) {
        if (this.dataSource && this.selectedValues && this.dataSource.length == this.selectedValues.length)
            this.isChecked = true;
        if (this.selectedValues)
            return this.selectedValues.some(x => x.itemValue === item.itemValue);
        else
            return false;
    }

    public onClick() {
        this.isChecked = !this.isChecked;
        this.selectedValues = this.isChecked ? this.dataSource.slice() : [];
        this.valueChange(this.selectedValues);
    }   
}