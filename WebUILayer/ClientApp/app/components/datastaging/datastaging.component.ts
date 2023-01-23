import { Component, Renderer2 } from '../angular.component';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'datastaging',
    templateUrl: './datastaging.component.html',    
})

export class DatastagingComponent {
    public isLoading: boolean = true;
    constructor(private globalSettings: GlobalSettings, private renderer: Renderer2) {
        this.globalSettings.showMenu = true;
        this.renderer.removeClass(document.body, "app-full-view");
    }

    ngOnInit() {
    }
}