import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { AvailabilityResComponent } from "./availabilityres.component";
import { DatesResComponent } from "./datesres.component";
import { ResidualsCommonModule } from '../common/residualscommon.module';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';

@NgModule({
    declarations: [AvailabilityResComponent, DatesResComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, LoaderModule, ResidualsCommonModule,
        RouterModule.forChild([{ path: '', component: AvailabilityResComponent },
            { path: 'dates', component: DatesResComponent }])
    ],
    exports: [AvailabilityResComponent, DatesResComponent]
})

export class AvailabilityResModule { }
