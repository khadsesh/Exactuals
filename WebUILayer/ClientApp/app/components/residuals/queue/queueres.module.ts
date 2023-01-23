import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';
import { UsageSingleUpdateResComponent } from './usagesingleupdateres.component';
import { UsageMassUpdateResComponent } from './usagemassupdateres.component';
import { UsageUploadUsageResComponent } from './usageuploadusageres.component';
import { FlyoffSearchModule } from '../../flyoffsearch/flyoffsearch.module';
import { UsageResComponent } from './usageres.component';
import { QueueResComponent } from './queueres.component';
import { ResidualsCommonModule } from "../common/residualscommon.module";

@NgModule({
    declarations: [QueueResComponent, UsageResComponent, UsageSingleUpdateResComponent, UsageMassUpdateResComponent, UsageUploadUsageResComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, LoaderModule, FlyoffSearchModule, ResidualsCommonModule,
        RouterModule.forChild([{ path: '', component: QueueResComponent },
        { path: 'usage', component: UsageResComponent }])
    ],
    exports: [QueueResComponent, UsageResComponent]
})

export class QueueResModule { }
