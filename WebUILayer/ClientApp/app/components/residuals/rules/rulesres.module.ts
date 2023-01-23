import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { RulesResComponent } from "./rulesres.component";
import { ContractResComponent } from "./contractres.component";
import { GuildObligationResComponent } from "./guildobligationres.component";
import { MinimumsResComponent } from "./minimumsres.component";
import { PensionResComponent } from "./pensionres.component";
import { FilterResComponent } from "./filterres.component";
import { TablesResComponent } from "./tablesres.component";
import { ResidualsCommonModule } from "../common/residualscommon.module";
import { ContractHierMenuResComponent } from "./contracthiermenures.component";
import { TablesMenuResComponent } from './tablesmenures.component';
import { TablesCalcFormulasMarketMatrix } from './tablescalcformulasmarketmatrixres.component';
import { TablesTimeSlotConversion } from './tablestimeslotconversion.component';
import { ContractDueDatesResComponent } from './contractduedatesres.component';
import { MinimumsMenuResComponent } from './minimumsmenures.component';
import { ContractPensionGroupsResComponent } from './contractpensiongroupsres.component';
import { ContractAllocationResComponent } from './contractallocationres.component';
import { MinimumsContractTypeListComponent } from './minimumscontracttypelist.component';
import { MinimumInitialCompensationResComponent } from './minimumsinitialcompensationres.component';
import { MinimumsByMadeForMarketComponent } from './minimumsbymadeformarket.component';
import { CommonHistoryResComponent } from './commonhistoryres.component';
import { ContractGuildResComponent } from './contractguildres.component';
import { ContractContractsResComponent } from './contractcontractsres.component';
import { ContractVersionResComponent } from './contractversionres.component';
import { MinimumsPrimeTimeBaseResComponent } from './minimumsprimetimebaseres.component';
import { MinimumsTimeSalaryUnitsResComponent } from './minimumstimesalaryunitsres.component';
import { GuildObligationDetailResComponent } from "./guildobligationdetailres.component";
import { TablesAllocationBaseListComponent } from "./tablesallocationbaselist.component";
import { GuildObligationTableResComponent } from "./guildobligationtableres.component";
import { TablesSAPMktFmtMappingListComponent } from './tablessapmktfmtmappinglist.component';
import { PensionCeilingResComponent } from './pensionceilingres.component';
import { MinimumsAllocationJobCatResComponent } from './minimumsallocationjobcatres.component';
import { TablesSAPGLAccMappingListComponent } from './tablessapglaccmappinglist.component';
import { PensionCodesResComponent } from './pensioncodesres.component';
import { TemplatesTerritoryPercentageTemplatesComponent } from "./templatesterritorypercentagetemplates.component";
import { TemplatesMenuResComponent } from "./templatesmenures.component";
import { TemplatesTerritoryPercentageListComponent } from "./templatesterritorypercentagelist.component";
import { TemplatesTerritoryTemplateResComponent } from "./templatesterritorytemplate.component";
import { TemplatesTerritoryTemplateTerritoryResComponent } from "./templatesterritorytemplateterritory.component";
import { TemplateTerritoryResComponent } from "./templateterritoryres.component";
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';
import { MinimumInitialCompByJobCategoryResComponent } from "./minimumsinitialcompbyjobcategoryres.component";
import { TablesPlatformMaintenanceComponent } from "./tablesplatformmaintenance.component";
import { TablesPlatformSubscriberMaintenanceComponent } from "./tablesplatformsubscribermaintenance.component";
@NgModule({
    declarations: [RulesResComponent, ContractResComponent, GuildObligationResComponent, MinimumsResComponent, PensionResComponent, FilterResComponent, TablesResComponent
        , ContractHierMenuResComponent, TablesMenuResComponent, TablesCalcFormulasMarketMatrix, TablesTimeSlotConversion, ContractDueDatesResComponent, MinimumsMenuResComponent, ContractPensionGroupsResComponent
        , ContractAllocationResComponent, MinimumsContractTypeListComponent, MinimumInitialCompensationResComponent, MinimumsByMadeForMarketComponent, CommonHistoryResComponent
        , ContractGuildResComponent, ContractContractsResComponent, ContractVersionResComponent, MinimumsPrimeTimeBaseResComponent, MinimumsTimeSalaryUnitsResComponent, TablesAllocationBaseListComponent
        , GuildObligationDetailResComponent, GuildObligationTableResComponent, TablesSAPMktFmtMappingListComponent, PensionCeilingResComponent, MinimumsAllocationJobCatResComponent, TablesSAPGLAccMappingListComponent, PensionCodesResComponent
        , TemplatesTerritoryPercentageTemplatesComponent, TemplatesMenuResComponent, TemplatesTerritoryPercentageListComponent, TemplatesTerritoryTemplateResComponent
        , TemplatesTerritoryTemplateTerritoryResComponent, TemplateTerritoryResComponent, MinimumInitialCompByJobCategoryResComponent, TablesPlatformMaintenanceComponent, TablesPlatformSubscriberMaintenanceComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, LoaderModule, ResidualsCommonModule,
        RouterModule.forChild([{ path: '', component: RulesResComponent },
        { path: 'contract', component: ContractResComponent },
        { path: 'guild-obligation', component: GuildObligationResComponent },
        { path: 'minimums', component: MinimumsResComponent },
        { path: 'pension', component: PensionResComponent },
        { path: 'filter', component: FilterResComponent },
        { path: 'tables', component: TablesResComponent },
        { path: 'templates-territory-percentage-templates', component: TemplatesTerritoryPercentageTemplatesComponent },
        { path: 'templates-territory-template', component: TemplatesTerritoryTemplateResComponent },
        { path: 'templates-territory-percentage-list', component: TemplatesTerritoryPercentageListComponent },
        { path: 'templates-territory-template-territory', component: TemplatesTerritoryTemplateTerritoryResComponent },
        { path: 'tables-calcformulas-market-matrix', component: TablesCalcFormulasMarketMatrix },
        { path: 'tables-time-slot-conversion', component: TablesTimeSlotConversion },
        { path: 'contract-duedates', component: ContractDueDatesResComponent },
        { path: 'pension-groups', component: ContractPensionGroupsResComponent },
        { path: 'allocation', component: ContractAllocationResComponent },
        { path: 'minimums-contract-type-list', component: MinimumsContractTypeListComponent },
        { path: 'minimums-initial-compensation', component: MinimumInitialCompensationResComponent },
        { path: 'minimums-by-made-for-market', component: MinimumsByMadeForMarketComponent },
        { path: 'minimums-initial-compensation-history', component: CommonHistoryResComponent },
        { path: 'minimums-history', component: CommonHistoryResComponent },
        { path: 'minimums-by-made-for-market-history', component: CommonHistoryResComponent },
        { path: 'minimums-prime-time-base', component: MinimumsPrimeTimeBaseResComponent },
        { path: 'minimums-prime-time-base-history', component: CommonHistoryResComponent },
        { path: 'minimums-time-and-salary-units', component: MinimumsTimeSalaryUnitsResComponent },
        { path: 'tables-allocation-base-list', component: TablesAllocationBaseListComponent },
        { path: 'minimums-time-and-salary-units-history', component: CommonHistoryResComponent },
        { path: 'tables-sap-market-format-mapping-list', component: TablesSAPMktFmtMappingListComponent },
        { path: 'pension-percent-history', component: CommonHistoryResComponent },
        { path: 'pension-ceiling', component: PensionCeilingResComponent },
        { path: 'pension-ceiling-wga', component: PensionCeilingResComponent },
        { path: 'pension-ceiling-history', component: CommonHistoryResComponent },
        { path: 'pension-ceiling-wga-history', component: CommonHistoryResComponent },
        { path: 'minimums-allocation-by-job-category-unit', component: MinimumsAllocationJobCatResComponent },
        { path: 'minimums-allocation-by-job-category-unit-history', component: CommonHistoryResComponent },
        { path: 'tables-sap-gl-account-mapping-list', component: TablesSAPGLAccMappingListComponent },
        { path: 'pension-codes', component: PensionCodesResComponent },
        { path: 'minimums-allocation-by-job-category-percent', component: MinimumsAllocationJobCatResComponent },
        { path: 'minimums-allocation-by-job-category-percent-history', component: CommonHistoryResComponent },
        { path: 'minimums-initial-compensation-by-job-category', component: MinimumInitialCompByJobCategoryResComponent },
        { path: 'minimums-initial-compensation-by-job-category-history', component: CommonHistoryResComponent },
        { path: 'tables-platform-maintenance', component: TablesPlatformMaintenanceComponent },
        { path: 'tables-platform-subscriber-maintenance', component: TablesPlatformSubscriberMaintenanceComponent },
        ])
    ],
    exports: [RulesResComponent, ContractResComponent, GuildObligationResComponent, MinimumsResComponent, PensionResComponent, FilterResComponent, TablesResComponent, MinimumsByMadeForMarketComponent, TemplatesTerritoryPercentageTemplatesComponent, TemplatesMenuResComponent, TemplatesTerritoryPercentageListComponent, TemplatesTerritoryTemplateResComponent, TemplatesTerritoryTemplateTerritoryResComponent, TemplateTerritoryResComponent, TablesPlatformMaintenanceComponent, TablesPlatformSubscriberMaintenanceComponent]
})

export class RulesResModule { }
