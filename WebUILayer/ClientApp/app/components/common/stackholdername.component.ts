import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlobalSettings } from '../../config/global-settings';
@Component({
    selector: 'stackholdername',
    template: require('./stackholdername.component.html'),
    styles: [require('./stackholdername.component.css')]
})
export class StackholderNameComponent  {       
    constructor( private globalSettings: GlobalSettings) {    
    }  
}

