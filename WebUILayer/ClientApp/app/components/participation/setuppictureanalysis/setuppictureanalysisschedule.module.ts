import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { SetupPictureAnalysisScheduleComponent } from './setuppictureanalysisschedule.component';
import { SetupPictureAnalysisModule } from "./setuppictureanalysis.module";
import { SetupPictureAnalysisLabelCode } from "./setuppictureanalysislabelcode.component";
import { SetupPictureAnalysisChannels } from "./setuppictureanalysischannels.component";

@NgModule({
    declarations: [SetupPictureAnalysisScheduleComponent, SetupPictureAnalysisLabelCode, SetupPictureAnalysisChannels],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, SetupPictureAnalysisModule,
        RouterModule.forChild([{ path: '', component: SetupPictureAnalysisScheduleComponent }])
    ],
    exports: [SetupPictureAnalysisScheduleComponent, SetupPictureAnalysisLabelCode, SetupPictureAnalysisChannels]
})

export class SetupPictureAnalysisScheduleModule { }