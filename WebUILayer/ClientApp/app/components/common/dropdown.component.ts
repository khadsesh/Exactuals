import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, OnInit, ViewChild, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { ItemData } from '../common/base.component';
import { Directive, ElementRef, AfterViewChecked, Renderer, SimpleChanges } from '@angular/core';

@Component({
    selector: 'dropdownlist',
    template: require('./dropdown.component.html')
})
export class DropdownListComponent {
    @HostBinding('class.state-focused') valid: boolean;
    @ViewChild("dropdownlist") public dropdownlist: any;
    public data: Array<string>;
    public dataSource: Array<ItemData>;
    @Input()
    public isfilterable: boolean = false;
    @Input()
    public ListdataSource: Array<ItemData> = [{ itemData: "--Select--", itemValue: "0" }];
    @Input()
    public selectedValue: string;
    @Input()
    public istoggle: boolean = false;
    @Input()
    public Disabled: boolean = false;
    @Input()
    public listHeightInput: number = 200;
    @Input()
    public textField: any = 'itemData';
    @Input()
    public valueField: any = 'itemValue';
    @Input()
    public itemDisabledReq: boolean = false;
    @Input()
    public itemDisabledCallback: any ;
    @Output('onFilter')
    onFilter = new EventEmitter<any>();
    @Output('onValueChange')
    onValueChange = new EventEmitter<any>();
    @Output('onSelectionChange')
    onSelectionChange = new EventEmitter<any>();
    @Output('onFocus')
    onFocus = new EventEmitter<any>();
    @Output('onBlur')
    onBlur = new EventEmitter<any>();
    @Output('onClick')
    onClick = new EventEmitter<any>();

    handleFilter(value) {
        this.onFilter.emit(value);
    }

    handleValueChange(value) {
        this.onValueChange.emit(value);
    }

    handleSelectionChange(value) {
        this.onSelectionChange.emit(value);
    }

    handleFocus() {
        this.dropdownlist.toggle(this.istoggle);
        this.valid = true;
        this.onFocus.emit();
    }

    handleBlur() {
        this.valid = false;
        this.onBlur.emit();
    }

    handleClick(value: any) {
        if(this.Disabled) 
            return false;
        this.dropdownlist.toggle(this.istoggle);
        this.onClick.emit(value);
    }
}