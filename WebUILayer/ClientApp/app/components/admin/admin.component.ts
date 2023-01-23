import { Component, Renderer2 } from '../angular.component';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'admin',
    templateUrl: './admin.component.html'   
})

export class AdminComponent {
    public isLoading: boolean = true;
    constructor(private globalSettings: GlobalSettings, private renderer: Renderer2) {
        this.globalSettings.showMenu = true;
        this.renderer.removeClass(document.body, "app-full-view");
    }

    ngOnInit() {
    }
}