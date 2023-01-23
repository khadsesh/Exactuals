import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { SetupFootnotesComponent } from './setupfootnotes.component';

@NgModule({
    declarations: [SetupFootnotesComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule,
        RouterModule.forChild([{ path: '', component: SetupFootnotesComponent }])
    ],
    exports: [SetupFootnotesComponent]
})

export class SetupFootNotesModule { }