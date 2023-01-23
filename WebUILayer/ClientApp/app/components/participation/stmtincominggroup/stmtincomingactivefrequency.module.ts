import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { StmtIncomingActiveFrequencyComponent } from "./stmtincomingactivefrequency.component";
import { StmtIncomingGroupMenusModule } from "./stmtincominggroupmenus.module";

@NgModule({
    declarations: [StmtIncomingActiveFrequencyComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule,StmtIncomingGroupMenusModule, 
        RouterModule.forChild([{ path: '', component: StmtIncomingActiveFrequencyComponent }])
    ],
    exports: [StmtIncomingActiveFrequencyComponent]
})

export class StmtIncomingActiveFrequencyModule { }