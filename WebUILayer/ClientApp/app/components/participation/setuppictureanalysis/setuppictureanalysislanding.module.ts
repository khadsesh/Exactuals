import { NgModule, RouterModule, Routes, Router } from '../../angular.component';
import { SetupPictureAnalysisLandingComponent } from './setuppictureanalysislanding.component';
import { SetupPictureAnalysisModule } from "./setuppictureanalysis.module";

@NgModule({
    declarations: [SetupPictureAnalysisLandingComponent],
    imports: [SetupPictureAnalysisModule, RouterModule.forChild([{ path: '', component: SetupPictureAnalysisLandingComponent }]) ],
    exports: [SetupPictureAnalysisLandingComponent]
})

export class SetupPictureAnalysisLandingModule { }