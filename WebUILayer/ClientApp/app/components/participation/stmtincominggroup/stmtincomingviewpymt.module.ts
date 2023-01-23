import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { FlyoffSearchModule } from "../../flyoffsearch/flyoffsearch.module";
import { StmtIncomingViewPaymentComponent } from "./stmtincomingviewpymt.component";
import { StmtIncomingGroupMenusModule } from "./stmtincominggroupmenus.module";

@NgModule({
    declarations: [StmtIncomingViewPaymentComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, StmtIncomingGroupMenusModule, FlyoffSearchModule,
        RouterModule.forChild([{ path: '', component: StmtIncomingViewPaymentComponent }])
    ],
    exports: [StmtIncomingViewPaymentComponent]
})

export class StmtIncomingViewPaymentModule { }