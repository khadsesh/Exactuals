import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ToastModule } from 'ng2-toastr/ng2-toastr';
import { AppComponent } from './components/app/app.component'
import { NavMenuComponent } from './components/navmenu/navmenu.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { LandingPageComponent } from './components/landingpage/landingpage.component';

import { InputsModule, ButtonsModule, DialogModule } from '../app/components/kendo.component';
import { HttpClientModule } from '@angular/common/http';

import { LoaderModule } from './components/common/loader.module';
import { ParisDirectiveModule } from './directives/parisdirective.module';
import { ParisCommonModule } from './components/common/pariscommon.Module';
import { FlyoffSearchModule } from './components/flyoffsearch/flyoffsearch.module';
import { AngularDraggableModule } from 'angular2-draggable';
import { DuplicatetabComponent } from "./components/customerror/duplicatetab.component";

export const sharedConfig: NgModule = {
    bootstrap: [AppComponent],
    declarations: [
        AppComponent,
        NavMenuComponent,
        HomeComponent,
        LoginComponent,
        LandingPageComponent,
        DuplicatetabComponent
    ],
    providers: [
        DatePipe, PercentPipe
    ],
    exports: [
    ],
    imports: [
        HttpClientModule,
        InputsModule,
        ButtonsModule,
        DialogModule,
        FormsModule,
        LoaderModule,
        ParisDirectiveModule,
        ParisCommonModule,
        FlyoffSearchModule,
        ToastModule.forRoot(),
        AngularDraggableModule,
        RouterModule.forRoot([
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'home', component: HomeComponent },
            { path: 'login', component: LoginComponent },
            { path: 'login/:id', component: LoginComponent },
            { path: 'landingpage', component: LandingPageComponent },
            { path: 'admin', loadChildren: './components/admin/admin.module#AdminModule' },
           { path: 'datastaging', loadChildren: './components/datastaging/datastaging.module#DataStagingModule' },
            { path: 'participation', loadChildren: './components/participation/participation.module#ParticipationModule' },
           { path: 'processingmanager', loadChildren: './components/participation/processingmanager/processingmanager.module#ProcessingManagerModule' },
           { path: 'residuals', loadChildren: './components/residuals/residuals.module#ResidualsModule' },
            { path: 'duplicatetab', component: DuplicatetabComponent },
            { path: '**', redirectTo: 'home' }
        ])
    ]
};    