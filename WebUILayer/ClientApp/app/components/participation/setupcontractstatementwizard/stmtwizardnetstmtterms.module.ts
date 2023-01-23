import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule, AngularDraggableModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module';
import { StmtWizardNetStmtTermsComponent } from './stmtwizardnetstmtterms.component';

@NgModule({
    declarations: [StmtWizardNetStmtTermsComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        FlyoffSearchModule, ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, RouterModule.forChild([{ path: '', component: StmtWizardNetStmtTermsComponent }])],
    exports: [StmtWizardNetStmtTermsComponent]
})

export class StmtWizardNetStmtTermsModule { }