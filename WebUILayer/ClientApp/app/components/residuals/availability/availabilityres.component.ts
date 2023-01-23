import { Component, Renderer2 } from '../../angular.component';

@Component({
    selector: 'availabilityres',
    templateUrl: './availabilityres.component.html',  
})

export class AvailabilityResComponent {
    public isLoading: boolean = true;
    constructor() {        
    }

    ngOnInit() {
    }
}