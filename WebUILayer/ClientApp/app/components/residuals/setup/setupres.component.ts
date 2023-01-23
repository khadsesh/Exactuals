import { Component, Renderer2 } from '../../angular.component';

@Component({
    selector: 'setupres',
    templateUrl: './setupres.component.html',  
})

export class SetupResComponent {
    public isLoading: boolean = true;
    constructor() {        
    }

    ngOnInit() {
    }
}