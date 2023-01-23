import { Component, Renderer2 } from '../angular.component';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'residuals',
    templateUrl: './residuals.component.html',  
})

export class ResidualsComponent {
    public isLoading: boolean = true;
    constructor(private globalSettings: GlobalSettings, private renderer: Renderer2) {
        this.globalSettings.showMenu = true;
        this.renderer.removeClass(document.body, "app-full-view");
    }

    ngOnInit() {
    }
}