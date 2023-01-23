import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { StmtWizardContractStmtComponent } from './stmtwizardcontractstmt.component';

@NgModule({
    declarations: [StmtWizardContractStmtComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule,RouterModule.forChild([{ path: '', component: StmtWizardContractStmtComponent }])],
    exports: [StmtWizardContractStmtComponent]
})

export class StmtWizardContractStmtModule { }