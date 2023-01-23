import { Component } from '@angular/core';
import { Renderer2 } from "../angular.component";

@Component({
    selector: 'duplicatetab',
    templateUrl: './duplicatetab.component.html'    
})

export class DuplicatetabComponent{
    constructor(private renderer: Renderer2) {    
        this.renderer.addClass(document.body, "Hidelogin");
    }   
}
