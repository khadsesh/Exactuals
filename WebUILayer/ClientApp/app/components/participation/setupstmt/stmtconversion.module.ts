import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule, AngularDraggableModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { StmtConversionComponent } from './stmtconversion.component';
import { StmtConversionReportComponent } from './stmtconversionreport.component';
import { SetupStmtConversionInterestComponent } from "./stmtconversioninterest.component";
import { StmtConversionNPBEComponent } from "./stmtconversionnpbe.component";
import { StmtConversionDateComponent } from "./stmtconversiondates.component";

@NgModule({
    declarations: [StmtConversionComponent, StmtConversionReportComponent, SetupStmtConversionInterestComponent, StmtConversionDateComponent, StmtConversionNPBEComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, RouterModule.forChild([{ path: '', component: StmtConversionComponent }])],
    exports: [StmtConversionComponent, StmtConversionReportComponent, SetupStmtConversionInterestComponent, StmtConversionDateComponent, StmtConversionNPBEComponent]
})

export class StmtConversionModule { }