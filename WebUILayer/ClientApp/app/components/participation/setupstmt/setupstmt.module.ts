import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule,AngularDraggableModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { SetupStmtComponent } from "./setupstmt.component";
import { SelectionRangeComponent } from "./selectionrange.component";

@NgModule({
    declarations: [SetupStmtComponent, SelectionRangeComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, RouterModule.forChild([{ path: '', component: SetupStmtComponent }])],
    exports: [SetupStmtComponent, SelectionRangeComponent]
})

export class SetupStmtModule { }