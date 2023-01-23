import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { SetupStmtItemSnapshotComponent } from './setupstmtitemsnapshot.component';

@NgModule({
    declarations: [SetupStmtItemSnapshotComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, RouterModule.forChild([{ path: '', component: SetupStmtItemSnapshotComponent }])],
    exports: [SetupStmtItemSnapshotComponent]
})

export class SetupStmtItemSnapshotModule { }