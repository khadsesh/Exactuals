import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { ProcessResComponent } from "./processres.component";
import { InitiateResComponent } from "./initiateres.component";
import { MonitorResComponent } from "./monitorres.component";
import { PymtResComponent } from "./pymtres.component";
import { PymtAdjustmentResComponent } from "./pymtadjustmentres.component";
import { HVAllocationResComponent } from "./hvallocationres.component";
import { ReportsResComponent } from "./reportsres.component";
import { PayTVResComponent } from "./paytvres.component";
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module'
import { BatchDetailResComponent } from './batchdetailres.component';
import { BatchReqRevenueBasedResComponent } from './batchreqrevenuebasedres.component';
import { BatchReqAuditReportsResComponent } from './batchreqauditreportsres.component';
import { BatchReqUsageBasedResComponent } from './batchrequsagebasedres.component';
import { PayTVSubscriberResComponent } from './paytvsubscriberres.component';
import { ResidualsCommonModule } from '../common/residualscommon.module';
import { ReportsPensionExtractResComponent } from './reportspensionextractres.component';
import { ReportsMenuResComponent } from './reportsmenures.component';
import { ReportsForecastingExtractResComponent } from './reportsforecastingextractres.component';
import { ReportsPymtsExtractResComponent } from './reportspymtsextractres.component';
import { ReportsEPParisPaymentExtractResComponent } from './reportsepparispaymentextractres.component';
import { ReportsResidualsStatusResComponent } from './reportsresidualsstatusres.component';
import { ReportsPymtsExtractForSAGResComponent } from './reportspymtsextractforsagres.component';
import { ReportsObligationDetailExtractResComponent } from './reportsobligationdetailextract.component';
import { ReportsAuditReportsResComponent } from './reportsauditreportsres.component';
import { ReportsEstimatingExtractResComponent } from './reportsestimatingextractres.component';
import { ReportsReBillExtractResComponent } from './reportsrebillextractres.component';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';
import { AdvancesEarnedComponent } from "./advancesearned.component";
import { ReportsTalentAdvanceExtractResComponent } from "./reportstalentadvanceextractres.component";
import { MonitorActionsComponent } from './monitoractions.component';
import { PymtRereleaseComponent } from './pymtrereleaseres.component';
import { MonitorOfflineResComponent } from './monitorofflineres.component';
import { InitiateAddResComponent } from './initiateaddres.component';
import { ReportsGuildRevenueExtractResComponent } from './reportsguildrevenuebyworldareaextract.component';
import { ReportsSAPPaymentRequestExtractResComponent } from './reportssappaymentrequestextract.component';

@NgModule({
    declarations: [ProcessResComponent, InitiateResComponent, MonitorResComponent, PymtResComponent, PymtAdjustmentResComponent, HVAllocationResComponent, ReportsResComponent, PayTVResComponent, PayTVSubscriberResComponent
        , BatchDetailResComponent, BatchReqRevenueBasedResComponent, BatchReqAuditReportsResComponent, BatchReqUsageBasedResComponent, ReportsPensionExtractResComponent, ReportsMenuResComponent, ReportsForecastingExtractResComponent, ReportsPymtsExtractResComponent, ReportsEPParisPaymentExtractResComponent, ReportsResidualsStatusResComponent
        , ReportsPymtsExtractForSAGResComponent, ReportsObligationDetailExtractResComponent, ReportsAuditReportsResComponent, ReportsEstimatingExtractResComponent, ReportsReBillExtractResComponent, AdvancesEarnedComponent, ReportsTalentAdvanceExtractResComponent, MonitorActionsComponent, PymtRereleaseComponent, MonitorOfflineResComponent, InitiateAddResComponent, ReportsGuildRevenueExtractResComponent, ReportsSAPPaymentRequestExtractResComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, LoaderModule, FlyoffSearchModule, ResidualsCommonModule,
        RouterModule.forChild([{ path: '', component: ProcessResComponent },
        { path: 'initiate', component: InitiateResComponent },
        { path: 'monitor', component: MonitorResComponent },
        { path: 'payments', component: PymtResComponent },
        { path: 'pymt-adjustment', component: PymtAdjustmentResComponent },
        { path: 'hv-allocation', component: HVAllocationResComponent },
        { path: 'reports', component: ReportsResComponent },
        { path: 'pay-tv', component: PayTVResComponent },
        { path: 'pay-tv-subscriber', component: PayTVSubscriberResComponent },
        { path: 'intiate-batchdetail', component: BatchDetailResComponent },
        { path: 'reports-pension-extract', component: ReportsPensionExtractResComponent },
        { path: 'reports-forecasting-extract', component: ReportsForecastingExtractResComponent },
        { path: 'reports-payments-extract', component: ReportsPymtsExtractResComponent },
        { path: 'reports-epparis-payment-comparision', component: ReportsEPParisPaymentExtractResComponent },
        { path: 'reports-residual-status', component: ReportsResidualsStatusResComponent },
        { path: 'reports-payments-extract-for-sag', component: ReportsPymtsExtractForSAGResComponent },
        { path: 'reports-obligation-detail-extract', component: ReportsObligationDetailExtractResComponent },
        { path: 'reports-audit-reports', component: ReportsAuditReportsResComponent },
        { path: 'reports-estimating-extract', component: ReportsEstimatingExtractResComponent },
        { path: 'reports-re-bill-extract', component: ReportsReBillExtractResComponent },
        { path: 'advances-earned', component: AdvancesEarnedComponent },
        { path: 'reports-talent-advance-extract', component: ReportsTalentAdvanceExtractResComponent },
        { path: 'monitor-offline', component: MonitorOfflineResComponent },
        { path: 'initiate-add', component: InitiateAddResComponent },
        { path: 'reports-guild-revenue-by-worldarea-extract', component: ReportsGuildRevenueExtractResComponent },
        { path: 'reports-sap-payment-request-extract', component: ReportsSAPPaymentRequestExtractResComponent }
        ])

    ],
    exports: [ProcessResComponent, InitiateResComponent, MonitorResComponent, PymtResComponent, PymtAdjustmentResComponent, HVAllocationResComponent, ReportsResComponent, PayTVResComponent, PayTVSubscriberResComponent
        , BatchDetailResComponent, BatchReqRevenueBasedResComponent, BatchReqAuditReportsResComponent, BatchReqUsageBasedResComponent, ReportsPensionExtractResComponent, ReportsForecastingExtractResComponent, ReportsPymtsExtractResComponent, ReportsEPParisPaymentExtractResComponent, ReportsResidualsStatusResComponent
        , ReportsPymtsExtractForSAGResComponent, ReportsObligationDetailExtractResComponent, ReportsAuditReportsResComponent, ReportsEstimatingExtractResComponent, ReportsReBillExtractResComponent, AdvancesEarnedComponent, ReportsTalentAdvanceExtractResComponent, MonitorActionsComponent, PymtRereleaseComponent, MonitorOfflineResComponent, InitiateAddResComponent, ReportsGuildRevenueExtractResComponent, ReportsSAPPaymentRequestExtractResComponent]
})

export class ProcessResModule { }