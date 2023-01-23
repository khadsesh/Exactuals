import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../kendo.component';

import { ParisCommonModule } from '../common/pariscommon.Module'
import { ParisDirectiveModule } from './../../directives/parisdirective.module';
import { FlyoffSearchModule } from './../flyoffsearch/flyoffsearch.module'
import { LoaderModule } from '../common/loader.module';

import { SchedulingSourceStatusComponent } from "./schedulingsourcestatus/schedulingsourcestatus.component";
import { SchedulingCalcMasterR2MComponent } from "./schedulingcalcmasterr2m/schedulingcalcmasterr2m.component";
import { SchedulingCalcMasterRatesComponent } from "./schedulingcalcmasterrates/schedulingcalcmasterrates.component";
import { SchedulingCalcMasterTerritoryComponent } from "./schedulingcalcmasterterritory/schedulingcalcmasterterritory.component";
import { SchedulingCalcMasterGLCodeComponent } from "./schedulingcalcmasterglcode/schedulingcalcmasterglcode.component";
import { SchedulingSuspendedSourceComponent } from "./schedulingsuspendedsource/schedulingsuspendedsource.component";
import { SchedulingFeederSystemStatusComponent } from "./schedulingfeedersystemstatus/schedulingfeedersystemstatus.component";
import { SchedulingSourceComponent } from "./schedulingsource/schedulingsource.component";
import { SchedulingSourceNotifyComponent } from "./schedulingsource/schedulingsourcenotify.component";
import { SchedulingSourceScheduleComponent } from "./schedulingsource/schedulingsourceschedule.component";
import { SchedulingSourceLayoutComponent } from "./schedulingsource/schedulingsourcelayout.component";
import { SchedulingSourceLayoutSequenceComponent } from "./schedulingsource/schedulingsourcelayoutsequence.component";
import { SchedulingCalcMasterProductComponent } from "./schedulingcalcmasterproduct/schedulingcalcmasterproduct.component";
import { SchedulingCalcMasterSourceComponent } from "./schedulingcalcmastersource/schedulingcalcmastersource.component";
import { SchedulingFeederSystemComponent } from "./schedulingfeedersystem/schedulingfeedersystem.component";
import { TmpDataStagingUploadComponent } from "./tmpdatastagingupload/tmpdatastagingupload.component";
import { DataStagingAdjustmentsComponent } from "./datastagingadjustments/datastagingadjustments.component";
import { TmpDataStagingRevenueExpComponent } from "./tmpdatastagingrevenueexp/tmpdatastagingrevenueexp.component";
import { TmpDataStagingRevenueExpSearchDtlsComponent } from "./tmpdatastagingrevenueexp/tmpdatastagingrevenueexpsearchdtls.component";
import { DataStagingRevenueExpComponent } from "./datastagingrevenueexp/datastagingrevenueexp.component";
import { DataStagingRequestStatusComponent } from "./datastagingrequeststatus/datastagingrequeststatus.component";
import { DataStagingConsoleComponent } from "./datastagingconsole/datastagingconsole.component";
import { ReportsUnmappedComponent } from "./reportsunmapped/reportsunmapped.component";
import { ReportsSummaryReconComponent } from "./reportssummaryrecon/reportssummaryrecon.component";
import { ReportsHvarReportComponent } from "./reportshvarreport/reportshvarreport.component";
import { ReportsFeedStatusComponent } from "./reportsfeedstatus/reportsfeedstatus.component";
import { ReportsPictureReconComponent } from "./reportspicturerecon/reportspicturerecon.component";
import { SourceTablesCalendarComponent } from "./sourcetablescalendar/sourcetablescalendar.component";
import { SourceTablesCalendarDayComponent } from "./sourcetablescalendar/sourcetablescalendarday.component";
import { SourceTablesDataOriginSourceComponent } from "./sourcetablesdataoriginsource/sourcetablesdataoriginsource.component";
import { SourceTablesDataOriginComponent } from "./sourcetablesdataorigin/sourcetablesdataorigin.component";
import { SourceTablesLicensorComponent } from "./sourcetableslicensor/sourcetableslicensor.component";
import { SourceTablesLicenseComponent } from "./sourcetableslicensor/sourcetableslicense.component";
import { SourceTablesLicenseeContractComponent } from "./sourcetableslicenseecontract/sourcetableslicenseecontract.component";
import { SourceTablesCallLetterComponent } from "./sourcetablescallletter/sourcetablescallletter.component";
import { MappingTablesCustomerComponent } from "./mappingtablescustomer/mappingtablescustomer.component";
import { MappingTablesR2MComponent } from "./mappingtablesr2m/mappingtablesr2m.component";
import { MappingTablesR2MMaintComponent } from "./mappingtablesr2m/mappingtablesr2mmaint.component";
import { MappingTablesLicensorComponent } from "./mappingtableslicensor/mappingtableslicensor.component";
import { MappingTablesLabelComponent } from "./mappingtableslabel/mappingtableslabel.component";
import { MappingTablesHVMarketComponent } from "./mappingtableshvmarket/mappingtableshvmarket.component";
import { MappingTablesTerritoryComponent } from "./mappingtablesterritory/mappingtablesterritory.component";
import { MappingTablesTerritoryMaintenanceComponent } from "./mappingtablesterritory/mappingtablesterritorymaintenance.component";

import { RevenueExpMidComponent } from './revenueexpmid/revenueexpmid.component';
import { RevenueExpenseDetailComponent } from './revenueexpensedetail/revenueexpensedetail.component';
import { DatastagingComponent } from "./datastaging.component";

@NgModule({
    declarations: [
        SchedulingSourceStatusComponent, SchedulingCalcMasterR2MComponent, SchedulingCalcMasterRatesComponent, SchedulingCalcMasterTerritoryComponent, SchedulingCalcMasterGLCodeComponent,
        SchedulingSuspendedSourceComponent, SchedulingFeederSystemStatusComponent, SchedulingSourceComponent, SchedulingSourceNotifyComponent, SchedulingSourceScheduleComponent, SchedulingSourceLayoutComponent,
        SchedulingSourceLayoutSequenceComponent, SchedulingCalcMasterProductComponent, SchedulingCalcMasterSourceComponent, SchedulingFeederSystemComponent,
        TmpDataStagingUploadComponent,
        DataStagingAdjustmentsComponent,
        DataStagingRequestStatusComponent, DataStagingConsoleComponent,
        ReportsUnmappedComponent, ReportsSummaryReconComponent, ReportsHvarReportComponent, ReportsFeedStatusComponent, ReportsPictureReconComponent,
        SourceTablesCalendarComponent, SourceTablesCalendarDayComponent, SourceTablesDataOriginSourceComponent, SourceTablesDataOriginComponent, SourceTablesLicensorComponent, SourceTablesLicenseComponent, SourceTablesLicenseeContractComponent,
        SourceTablesCallLetterComponent, MappingTablesCustomerComponent, MappingTablesR2MComponent,
        MappingTablesR2MMaintComponent, MappingTablesLicensorComponent, MappingTablesLabelComponent, MappingTablesHVMarketComponent, MappingTablesTerritoryComponent, MappingTablesTerritoryMaintenanceComponent,
        TmpDataStagingRevenueExpComponent, TmpDataStagingRevenueExpSearchDtlsComponent,
        DataStagingRevenueExpComponent,
        RevenueExpMidComponent, RevenueExpenseDetailComponent, DatastagingComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule,
        RouterModule.forChild([
            { path: '', component: DatastagingComponent },
            { path: 'datastg-scd-source_status', component: SchedulingSourceStatusComponent },
            { path: 'datastg-calc-r2m', component: SchedulingCalcMasterR2MComponent },
            { path: 'datastg-calc-rates', component: SchedulingCalcMasterRatesComponent },
            { path: 'datastg-calc-territory', component: SchedulingCalcMasterTerritoryComponent },
            { path: 'datastg-calc-rates', component: SchedulingCalcMasterRatesComponent },
            { path: 'datastg-calc-GLCode', component: SchedulingCalcMasterGLCodeComponent },
            { path: 'datastg-scd-suspended-src', component: SchedulingSuspendedSourceComponent },
            { path: 'datastg-scd-fdr-sys-status', component: SchedulingFeederSystemStatusComponent },
            { path: 'datastg-scd-source', component: SchedulingSourceComponent },
            { path: 'datastg-scd-source-notify', component: SchedulingSourceNotifyComponent },
            { path: 'datastg-scd-source-schedule', component: SchedulingSourceScheduleComponent },
            { path: 'datastg-scd-source-layout', component: SchedulingSourceLayoutComponent },
            { path: 'datastg-scd-source-sequence', component: SchedulingSourceLayoutSequenceComponent },
            { path: 'datastg-calc-product', component: SchedulingCalcMasterProductComponent },
            { path: 'datastg-calc-source', component: SchedulingCalcMasterSourceComponent },
            { path: 'datastg-scd-feeder-system', component: SchedulingFeederSystemComponent },
            { path: 'datastg-tds-upload', component: TmpDataStagingUploadComponent },
            { path: 'datastg-ds-adjustment', component: DataStagingAdjustmentsComponent },
            { path: 'datastg-tmp-revexp', component: TmpDataStagingRevenueExpComponent },
            { path: 'datastg-tmp-revexpsearchdtls', component: TmpDataStagingRevenueExpSearchDtlsComponent },
            { path: 'datastg-ds-revenue-exp', component: DataStagingRevenueExpComponent },
            { path: 'datastg-ds-request-status', component: DataStagingRequestStatusComponent },
            { path: 'datastg-ds-console', component: DataStagingConsoleComponent },
            { path: 'datastg-rpt-unmapped', component: ReportsUnmappedComponent },
            { path: 'datastg-rpt-summary-recon', component: ReportsSummaryReconComponent },
            { path: 'datastg-rpt-feed-status', component: ReportsFeedStatusComponent },
            { path: 'datastg-rpt-hvar-report', component: ReportsHvarReportComponent },
            { path: 'datastg-rpt-picture-recon', component: ReportsPictureReconComponent },
            { path: 'datastg-src-calendar', component: SourceTablesCalendarComponent },
            { path: 'datastg-src-calendar-day', component: SourceTablesCalendarDayComponent },
            { path: 'datastg-src-data-org-src', component: SourceTablesDataOriginSourceComponent },
            { path: 'datastg-src-data-origin', component: SourceTablesDataOriginComponent },
            { path: 'datastg-src-licensee-sor', component: SourceTablesLicensorComponent },
            { path: 'datastg-src-licensee-sor-license', component: SourceTablesLicenseComponent },
            { path: 'datastg-src-licensee-ctrct', component: SourceTablesLicenseeContractComponent },
            { path: 'datastg-src-call-letter', component: SourceTablesCallLetterComponent },
            { path: 'datastg-map-customer', component: MappingTablesCustomerComponent },
            { path: 'datastg-map-r2m', component: MappingTablesR2MComponent },
            { path: 'datastg-map-r2m-maint', component: MappingTablesR2MMaintComponent },
            { path: 'datastg-map-licensor', component: MappingTablesLicensorComponent },
            { path: 'datastg-map-label', component: MappingTablesLabelComponent },
            { path: 'datastg-map-HVMarket', component: MappingTablesHVMarketComponent },
            { path: 'datastg-map-territory', component: MappingTablesTerritoryComponent },
            { path: 'datastg-map-territory-maint', component: MappingTablesTerritoryMaintenanceComponent },
        ])
    ],
    exports: [
        SchedulingSourceStatusComponent, SchedulingCalcMasterR2MComponent, SchedulingCalcMasterRatesComponent, SchedulingCalcMasterTerritoryComponent, SchedulingCalcMasterGLCodeComponent,
        SchedulingSuspendedSourceComponent, SchedulingFeederSystemStatusComponent, SchedulingSourceComponent, SchedulingSourceNotifyComponent, SchedulingSourceScheduleComponent, SchedulingSourceLayoutComponent,
        SchedulingSourceLayoutSequenceComponent, SchedulingCalcMasterProductComponent, SchedulingCalcMasterSourceComponent, SchedulingFeederSystemComponent,
        TmpDataStagingUploadComponent,
        DataStagingAdjustmentsComponent,
        DataStagingRequestStatusComponent, DataStagingConsoleComponent,
        ReportsUnmappedComponent, ReportsSummaryReconComponent, ReportsHvarReportComponent, ReportsFeedStatusComponent, ReportsPictureReconComponent,
        SourceTablesCalendarComponent, SourceTablesCalendarDayComponent, SourceTablesDataOriginSourceComponent, SourceTablesDataOriginComponent, SourceTablesLicensorComponent, SourceTablesLicenseComponent, SourceTablesLicenseeContractComponent,
        SourceTablesCallLetterComponent, MappingTablesCustomerComponent, MappingTablesR2MComponent,
        MappingTablesR2MMaintComponent, MappingTablesLicensorComponent, MappingTablesLabelComponent, MappingTablesHVMarketComponent, MappingTablesTerritoryComponent, MappingTablesTerritoryMaintenanceComponent,
        TmpDataStagingRevenueExpComponent, TmpDataStagingRevenueExpSearchDtlsComponent,
        DataStagingRevenueExpComponent,
        RevenueExpMidComponent, RevenueExpenseDetailComponent, DatastagingComponent
    ]
})
export class DataStagingModule { }
