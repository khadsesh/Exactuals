import { NgModule, CommonModule, FormsModule, RouterModule, Routes, Router, AngularSplitModule, AngularDraggableModule } from '../../angular.component';
import { ParticipationCommonModule } from "../common/participationcommon.module";
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from '../../../directives/parisdirective.module';
import { LoaderModule } from '../../common/loader.module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module';
import { StmtFormatComponent } from './stmtformat.component';
import { AddRowComponent } from './addrow.component';
import { AddColumnComponent } from './addcolumn.component';
import { AddFormatComponent } from './addformat.component';
import { AssignItemComponent } from './assignitem.component';
import { StmtFormatItemRefComponent } from './stmtformatitemref.component';
import { StmtFormatPreviewComponent } from './stmtformatpreview.component';


@NgModule({
    declarations: [StmtFormatComponent, AddRowComponent, AddColumnComponent, AddFormatComponent, AssignItemComponent, StmtFormatPreviewComponent, StmtFormatItemRefComponent],
    imports: [FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        FlyoffSearchModule,ParisCommonModule, ParisDirectiveModule, LoaderModule, ParticipationCommonModule, RouterModule.forChild([{ path: '', component: StmtFormatComponent }])],
    exports: [StmtFormatComponent, AddRowComponent, AddColumnComponent, AddFormatComponent, AssignItemComponent, StmtFormatPreviewComponent, StmtFormatItemRefComponent]
})

export class StmtFormatModule { }