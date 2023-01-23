import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { sharedConfig } from './app.module.shared';
import { MessageComponent } from './components/common/message.component';
import { CustomErrorHandler } from './components/common/customErrorHandler';

@NgModule({
    bootstrap: sharedConfig.bootstrap,
    declarations: [sharedConfig.declarations, MessageComponent],
    entryComponents: [MessageComponent],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        HttpModule,
        ...sharedConfig.imports
    ],
    providers: [
        { provide: 'ORIGIN_URL', useValue: location.origin },
        { provide: ErrorHandler, useClass: CustomErrorHandler }
    ]
})
export class AppModule {
}
