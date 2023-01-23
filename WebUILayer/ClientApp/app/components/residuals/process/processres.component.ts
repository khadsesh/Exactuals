import { Component, Renderer2 } from '../../angular.component';

@Component({
    selector: 'processres',
    templateUrl: './processres.component.html',  
})

export class ProcessResComponent {
    public isLoading: boolean = true;
    constructor() {        
    }

    ngOnInit() {
    }
}