import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module';
import { AuditDSDrillDownComponent } from './auditdsdrilldown.component';
import { ParisDirectiveModule } from "../../../directives/parisdirective.module";

@NgModule({
    declarations: [AuditDSDrillDownComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, FlyoffSearchModule,
        RouterModule.forChild([{ path: '', component: AuditDSDrillDownComponent }])
    ],
    exports: [AuditDSDrillDownComponent]
})

export class AuditDSDrillDownModule { }