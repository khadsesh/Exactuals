import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DialogModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { AuditMappingComponent } from './auditmapping.component';
import { ParisDirectiveModule } from "../../../directives/parisdirective.module";

@NgModule({
    declarations: [AuditMappingComponent],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, InputsModule, ButtonsModule, DialogModule,
        ParisCommonModule, ParisDirectiveModule, LoaderModule, RouterModule.forChild([{ path: '', component: AuditMappingComponent }])
    ],
    exports: [AuditMappingComponent]
})

export class AuditMappingModule { }