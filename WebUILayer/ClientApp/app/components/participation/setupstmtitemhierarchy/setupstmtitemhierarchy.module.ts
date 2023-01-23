import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module'
import { LoaderModule } from '../../common/loader.module';
import { ParticipationCommonModule } from "../common/participationcommon.module";

import { SetupStmtItemHierarchy } from './setupstmtitemhierarchy.component';
import { ItmHieContractConstantComponent } from "./itmhiecontractconstant.component";
import { SetupStmtItemHierCalcGrossParticipationComponent } from './calcgrossparticipation.component';
import { ItmHieBonusComponent } from "./bonus.component";
import { SetupStmtItemHierHomeVideoRoyaltyComponent } from './itemhierhomevideoroyalty.component';
import { SetupStmtItemHierAssignItemComponent } from './itemhierassignitem.component';
import { SetupStmtItemHierNewVersionComponent } from './itemhiernewversion.component';
import { SetupStmtItemHierCalculateResidualsComponent } from './itemhiercalculateresiduals.component';
import { ItmHieGetCellComponent } from "./itemhiergetcell.component";
import { SetupStmtItemHierExpressionComponent } from './itemhierexpression.component';
import { SetupStmtItemHierCalculateTermsDealShareComponent } from './itemhiercalculatetermsdealshare.component';
import { SetupStmtItemHierCalcFeeComponent } from "./itemhiercalculatefee.component";
import { SetupStmtItemHierDueComponent } from "./itemhierdue.component";
import { SetupStmtItemHierCalcProductionCostInterestComponent } from './itemhiercalculateproductioncostinterest.component';
import { SetupStmtItemHierMinMaxComponent } from "./itemhierminmax.component";
import { SetupStmtItemHierEventComponent } from "./itemhierevent.component";
import { SetupStmtItemHierMinMaxAllocationsComponent } from './itemhierminmaxallocations.component';
import { SetupStmtItemHierAdvanceComponent } from "./itemhieradvance.component";
import { ItmHieTotalComponent } from './itemhiertotal.component';
import { SetupStmtItemHierRecoupableStatementComponent } from "./itemhierrecoupablestmt.component";
import { ItemDeletionDependencyListComponent } from './itemhieritemdeletiondependency.component';

@NgModule({
    declarations: [
        SetupStmtItemHierarchy, ItmHieContractConstantComponent, SetupStmtItemHierCalcGrossParticipationComponent,
        ItmHieBonusComponent, SetupStmtItemHierHomeVideoRoyaltyComponent, SetupStmtItemHierAssignItemComponent,
        SetupStmtItemHierNewVersionComponent, SetupStmtItemHierCalculateResidualsComponent, ItmHieGetCellComponent, SetupStmtItemHierExpressionComponent,
        SetupStmtItemHierCalculateTermsDealShareComponent, SetupStmtItemHierCalcFeeComponent, SetupStmtItemHierDueComponent,
        SetupStmtItemHierCalcProductionCostInterestComponent,
        SetupStmtItemHierMinMaxComponent, SetupStmtItemHierEventComponent,
        SetupStmtItemHierMinMaxAllocationsComponent, SetupStmtItemHierAdvanceComponent, ItmHieTotalComponent
        , ItemDeletionDependencyListComponent, SetupStmtItemHierRecoupableStatementComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule, ParticipationCommonModule,
        RouterModule.forChild([{ path: '', component: SetupStmtItemHierarchy }])
    ],
    exports: [
        SetupStmtItemHierarchy, ItmHieContractConstantComponent, SetupStmtItemHierCalcGrossParticipationComponent,
        ItmHieBonusComponent, SetupStmtItemHierHomeVideoRoyaltyComponent, SetupStmtItemHierAssignItemComponent,
        SetupStmtItemHierNewVersionComponent, SetupStmtItemHierCalculateResidualsComponent, ItmHieGetCellComponent, SetupStmtItemHierExpressionComponent,
        SetupStmtItemHierCalculateTermsDealShareComponent, SetupStmtItemHierCalcFeeComponent, SetupStmtItemHierDueComponent,
        SetupStmtItemHierCalcProductionCostInterestComponent, SetupStmtItemHierMinMaxComponent, SetupStmtItemHierEventComponent,
        SetupStmtItemHierMinMaxAllocationsComponent, SetupStmtItemHierAdvanceComponent, ItmHieTotalComponent, ItemDeletionDependencyListComponent, SetupStmtItemHierRecoupableStatementComponent
    ]
})

export class StmtItemHierarchyModule { }
