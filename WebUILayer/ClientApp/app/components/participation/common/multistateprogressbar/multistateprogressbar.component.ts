import { Component, Input, ViewEncapsulation } from '../../../angular.component';

@Component({
    selector: 'multistate-progressbar',
    templateUrl: './multistateprogressbar.component.html',
    styleUrls: ['./multistateprogressbar.component.css'],
    encapsulation: ViewEncapsulation.None
})

export class MultiStateProgressBarComponent {
    @Input("listItems") public listItems =
    [{ "tooltipName": "Assign Templates", "isActive": true },
    { "tooltipName": "Reassign Templates", "isActive": true },
    { "tooltipName": "ReAssign Templates", "isActive": false }];

    constructor() {

    }
    
}

