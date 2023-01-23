import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { SetupPictureAnalysisProfAnalysisComponent } from './setuppictureanalysisprofanalysis.component';
import { SetupPictureAnalysisModule } from "./setuppictureanalysis.module";

@NgModule({
    declarations: [SetupPictureAnalysisProfAnalysisComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, SetupPictureAnalysisModule,
        RouterModule.forChild([{ path: '', component: SetupPictureAnalysisProfAnalysisComponent }])
    ],
    exports: [SetupPictureAnalysisProfAnalysisComponent]
})

export class SetupPictureAnalysisProfAnalysisModule { }