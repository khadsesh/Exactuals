import { Component, Renderer2 } from '../../angular.component';

@Component({
    selector: 'queueres',
    templateUrl: './queueres.component.html',  
})

export class QueueResComponent {
    public isLoading: boolean = true;
    constructor() {        
    }

    ngOnInit() {
    }
}