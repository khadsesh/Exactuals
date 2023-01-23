import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module';
import { LoaderModule } from '../../common/loader.module';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { SetupPictureAnalysisHeadingsComponent } from './setuppictureanalysisheadings.component';
import { SetupPictureAnalysisModule } from "./setuppictureanalysis.module";
import { ParisDirectiveModule } from "../../../directives/parisdirective.module";

@NgModule({
    declarations: [SetupPictureAnalysisHeadingsComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, SetupPictureAnalysisModule,
        RouterModule.forChild([{ path: '', component: SetupPictureAnalysisHeadingsComponent }])
    ],
    exports: [SetupPictureAnalysisHeadingsComponent]
})

export class SetupPictureAnalysisHeadingsModule { }