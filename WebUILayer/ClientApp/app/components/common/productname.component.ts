import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlobalSettings } from '../../config/global-settings';
@Component({
    selector: 'productname',
    template: require('./productname.component.html'),
    styles: [require('./productname.component.css')]
})
export class ProductNameComponent  {       
    constructor( private globalSettings: GlobalSettings) {    
    }  
}

