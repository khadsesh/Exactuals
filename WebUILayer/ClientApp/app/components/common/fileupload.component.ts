import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadModule, FileRestrictions, SelectEvent, ClearEvent, RemoveEvent, FileInfo } from '@progress/kendo-angular-upload';

@Component({
    selector: 'fileupload',
    template: require('./fileupload.component.html'),
    styles: [require('./fileupload.component.css')],
    encapsulation: ViewEncapsulation.None
})

export class FileUploadComponent {
    @Input('IsAutoUpload') isAutoUpload: boolean = false;
    @Input('requireMultiple') requireMultiple: boolean = false;
    @Input('IsBatchUpload') isBatchUpload: boolean = false;
    @Input('fileExtRestrictions') fileExtRestrictions = [];

    @Output('onSelectFile')
    onSelectFile = new EventEmitter<any>();

    @Output('onRemoveFile')
    onRemoveFile = new EventEmitter<any>();

    public uploadRestrictions: FileRestrictions = {
        allowedExtensions: this.fileExtRestrictions
    };

    public selectEventHandler(e: SelectEvent) {
        this.onSelectFile.emit(e);
    }

    public removeEventHandler(e: RemoveEvent) {
        this.onRemoveFile.emit(e);
    }
}

