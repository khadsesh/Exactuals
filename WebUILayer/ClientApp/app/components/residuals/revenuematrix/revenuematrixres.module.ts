import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { RevenueMatrixResComponent } from "./revenuematrixres.component";
import { ExtractReportResComponent } from "./extractreportres.component";
import { FlyoffSearchModule } from '../../flyoffsearch/flyoffsearch.module';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';

@NgModule({
    declarations: [RevenueMatrixResComponent, ExtractReportResComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, LoaderModule, FlyoffSearchModule,
        RouterModule.forChild([{ path: '', component: RevenueMatrixResComponent }
            , { path: 'extract-report', component: ExtractReportResComponent }])
    ],
    exports: [RevenueMatrixResComponent, ExtractReportResComponent]
})

export class RevenueMatrixResModule { }
