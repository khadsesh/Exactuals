import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { ButtonPanelAccess } from '../common/base.component';
import { AuthenticationService } from '../../../providers/providers.component';
import { ViewContainerRef } from '../angular.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'buttonpanel',
    template: require('./buttonpanel.component.html'),
    styles: [require('./buttonpanel.component.css')]
})
export class ButtonPanelComponent {
    public isLoading: boolean = false;

    @Input("PanelAccess") PanelAccess: ButtonPanelAccess;

    @Output('onClickAdd')
    onClickAdd = new EventEmitter<any>();

    @Output('onClickUpdate')
    onClickUpdate = new EventEmitter<any>();

    @Output('onClickDelete')
    onClickDelete = new EventEmitter<any>();

    @Output('onClickSearch')
    onClickSearch = new EventEmitter<any>();

    @Output('onClickReset')
    onClickReset = new EventEmitter<any>();

    public constructor(public aservice: AuthenticationService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions) {
        this.PanelAccess = new ButtonPanelAccess();
    }

    public showToastrMessage(content: string) {
        this.toastr.setRootViewContainerRef(this.vcr);
        this.toastrOptions.toastLife = 5000;
        this.toastrOptions.positionClass = "toast-top-center";
        this.toastrOptions.showCloseButton = true;
        this.toastr.error(content, "Information / Warning", this.toastrOptions);
    }

    public onClickedButton(mode) {
        this.isLoading = true;
        this.aservice.ValidateUserSession().subscribe(result => {
            if (!result.json().status)
                this.showToastrMessage(result.json().lastUserMessage);
            else {
                switch (mode) {
                    case 'Add':
                        this.onClickAdd.emit();
                        break;
                    case 'Edit':
                        this.onClickUpdate.emit();
                        break;
                    case 'Delete':
                        this.onClickDelete.emit();
                        break;
                    default:
                        break;
                }
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickedSearch() {
        this.onClickSearch.emit();
    }

    public onClickedReset() {
        this.onClickReset.emit();
    }
}