import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { StmtIncomingGroupComponent } from "./stmtincominggroup.component";
import { StmtIncomingGroupMenusModule } from "./stmtincominggroupmenus.module";
import { FlyoffSearchModule } from "../../flyoffsearch/flyoffsearch.module";


@NgModule({
    declarations: [StmtIncomingGroupComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, StmtIncomingGroupMenusModule, FlyoffSearchModule,
        RouterModule.forChild([{ path: '', component: StmtIncomingGroupComponent }])
    ],
    exports: [StmtIncomingGroupComponent]
})

export class StmtIncomingGroupModule { }