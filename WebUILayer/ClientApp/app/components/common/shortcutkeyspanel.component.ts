import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { ButtonPanelAccess } from '../common/base.component';
import { environmentSettings, ApplicationId } from '../common/constants';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'shortcutkeyspanel',
    template: require('./shortcutkeyspanel.component.html'),
    styles: [require('./shortcutkeyspanel.component.css')]
})
export class ShortCutKeysPanel {
    private isSKeyEnable: boolean = false;
    public enviOptions = environmentSettings;
    @Input('screenName') screenName: string = "N.A.";
    public applicationIdList = ApplicationId; 

    constructor(private globalSettings: GlobalSettings) { }

    private closeSKPanel() {
        this.enviOptions.toggleShortCutKeyPanel = false;
    }
    
}

