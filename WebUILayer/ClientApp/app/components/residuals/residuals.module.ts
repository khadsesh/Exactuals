import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,ContextMenuModule } from '../kendo.component';

import { ParisCommonModule } from '../common/pariscommon.Module'
import { ParisDirectiveModule } from './../../directives/parisdirective.module';
import { FlyoffSearchModule } from './../flyoffsearch/flyoffsearch.module';
import { LoaderModule } from '../common/loader.module';
import { ResidualsComponent } from "./residuals.component";

@NgModule({
    declarations: [ResidualsComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule, ContextMenuModule,
        RouterModule.forChild([{ path: '', component: ResidualsComponent },
        { path: 'setup', loadChildren: './setup/setupres.module#SetupResModule' },
        { path: 'availability', loadChildren: './availability/availabilityres.module#AvailabilityResModule' },
        { path: 'queue', loadChildren: './queue/queueres.module#QueueResModule' },
        { path: 'process', loadChildren: './process/processres.module#ProcessResModule' },
        { path: 'revenue-matrix', loadChildren: './revenuematrix/revenuematrixres.module#RevenueMatrixResModule' },
        { path: 'rules', loadChildren: './rules/rulesres.module#RulesResModule' }])
    ],
    exports: [ResidualsComponent]
})

export class ResidualsModule { }
