import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../kendo.component';

import { ParisCommonModule } from '../common/pariscommon.Module'
import { ParisDirectiveModule } from './../../directives/parisdirective.module';
import { FlyoffSearchModule } from './../flyoffsearch/flyoffsearch.module';
import { LoaderModule } from '../common/loader.module';

import { SetupContractComponent } from "./setupcontract/setupcontract.component";
import { PaymentLetterTemplatesComponent } from "./paymentlettertemplates/lettertemplates.component";
import { PaymentMaintainClausesComponent } from './paymentlettertemplates/maintainclauses.component';
import { PaymentListClausesComponent } from './paymentlettertemplates/listclauses.component';
import { SetupContractStmtFrequencyComponent } from './setupcontractstmtfrequency/setupcontractstmtfrequency.component';
import { SetupcontractHistoryComponent } from './setupcontract/setupcontracthistory.component';
import { SetupContractStmtProcOrderComponent } from './setupcontractstmtprocorder/setupcontractstmtprocorder.component';
import { AdjustmentReportComponent } from "./common/adjustmentreport/adjustmentreport.component";
import { SetupContractTerritoryHierarchyComponent } from './setupcontractterritoryhierarchy/setupcontractterritoryhierarchy.component';
import { SetupContractActiveFrequencyComponent } from './setupcontractactivefrequency/setupcontractactivefrequency.component';
import { SetupContractAdjustmentReportComponent } from './setupcontractadjustmentreport/setupcontractadjustmentreport.component';
import { SetupAdjustmentsComponent } from './setupadjustments/setupadjustments.component';
import { SetupContractSnapshotComponent } from './setupcontract/setupcontractsnapshot.component';
import { SetupTemplatesFeeTemplateComponent } from './setuptemplates/setuptempfeetemplate.component';
import { SetupTemplatesTerrTemplateComponent } from './setuptemplates/setuptempterrtemplate.component';
import { SetupContractCommentsComponent } from './setupcontract/setupcontractcomments.component';
import { ContractComponent } from './setupcontract/contract.component';
import { SetupContractHoldComponent } from './setupcontract/setupcontracthold.component';
import { GroupComponent } from './setupcontract/group.component';
import { PayeeComponent } from './setupcontract/payee.component';
import { RevisionComponent } from './setupcontract/revision.component';
import { GroupProductComponent } from './setupcontract/groupproduct.component';
import { CCsComponent } from './setupcontract/ccs.component';
import { BCCComponent } from './setupcontract/bcc.component';
import { FSOComponent } from './setupcontract/fso.component';
import { ParticipantComponent } from './setupcontract/participant.component';
import { SetupStmtItemHierRoyaltyRateComponent } from './setupstmtitemhierarchy/itemhierroyaltyrate.component';
import { SetupStmtItemHierFeesComponent } from './setupstmtitemhierarchy/itemhierfees.component';
import { ItemHierDrillDownComponent } from './setupstmtitemhierarchy/itemhierdrilldown.component';
import { ItemHierAdjustmentHistoryComponent } from './setupstmtitemhierarchy/itemhieradjustmenthistory.component';
import { SetupTemplatesComponent } from "./setuptemplates/setuptemplates.component";
import { SetupAdjustmentItemListComponent } from './setupadjustments/setupadjustmentitemlist.component';
import { SetupTemplatesTerrTemplateTerritoryComponent } from "./setuptemplates/setuptempterrtemplateterritory.component";
import { TemplateTerritoryComponent } from "./common/templateterritory/templateterritory.component";
import { SetupTemplatesStmtWizardOrderComponent } from './setuptemplates/setuptemplatesstmtwizardorder.component';
import { SetupTempListMgmtExceptionReport } from "./setuptemplates/setuptemplistmgmtexceptionreport.component";
import { SetupTemplatesTerrTemplateMgmtComponent } from "./setuptemplates/setuptempterrtemplatemgmt.component";
import { SetupTemplatesListMgmtComponent } from "./setuptemplates/setuptemplistmgmt.component";
import { StmtChangeCalculateReasonComponent } from "./stmtchangecalculatereason/stmtchangecalculatereason.component";
import { BatchRequestListQueueComponent } from "./batchrequestlistqueue/batchrequestlistqueue.component";
import { PictureAnalysisResidualsComponent } from './pictureanalysisresiduals/pictureanalysisresiduals.component';
import { PictureAnalysisFiltersComponent } from './pictureanalysisfilters/pictureanalysisfilters.component';
import { StmtProcessStmtsComponent } from './statementprocessstmt/statementprocessstmt.component';
import { PictureAnalysisProductReportComponent } from './pictureanalysisproductreport/pictureanalysisproductreport.component';
import { PictureAnalysisFiltersIncludeExcludeComponent } from './pictureanalysisfilters/pictureanalysisfiltersincludeexclude.component';
import { BatchRequestModifyQueueComponent } from "./batchrequestmodifyqueue/batchrequestmodifyqueue.component";
import { BatchRequestViewStatusComponent } from './batchrequestlistqueue/batchrequestviewstatus.component';
import { BatchRequestListQueueViewLogComponent } from './batchrequestlistqueue/batchrequestviewlog.component';
import { BatchRequestsRequestComponent } from './batchrequestsrequest/batchrequestsrequest.component';
import { BatchRequestViewErrorsComponent } from './batchrequestlistqueue/batchrequestviewerrors.component';
import { RouteQueueComponent } from "./routequeue/routequeue.component";
import { RouteContractComponent } from "./routecontract/routecontract.component";
import { ParticipationComponent } from "./participation.component";
import { RouteQueueUpdateActivity } from "./routequeue/routequeueupdateactivity.component";
import { AdjustmentReportCoverLetterComponent } from './setupcontractadjustmentreport/adjustmentreportcoverletter.component';
import { AdjustmentReportCoverLetterListClausesComponent } from './setupcontractadjustmentreport/adjustmentreportcoverletterlistclauses.component';
import { RouteApprovalReassignComponent } from "./routecontract/routecontractreassign.component";
import { RouteContractRouteComponent } from "./routecontract/routecontractroute.component";
import { RouteApprovalAssignOTSComponent } from "./routecontract/routecontractassignots.component";
import { SetupTempFeeItemComponent } from './setuptemplates/setuptempfeeitem.component';
import { RouteQueueApprovalStmtComponent } from "./routequeue/routequeueapprovalstmt.component";
import { RouteQueueUpdateIncomingPayment } from "./routequeue/routequeueupdateincomingpymt.component";
import { RouteQueueContractRouting } from "./routequeue/routequeuecontractrouting.component";
import { RouteQueueBatchRequest } from "./routequeue/routequeuebatchrequest.component";
import { ParticipationCommonModule } from "./common/participationcommon.module";

import { OPSCStatementQueueComponent } from "./opsc/opscstatementqueue.component";
import { OPSCContractsComponent } from "./opsc/opsccontracts.component";
import { OPSCContractHistoryComponent }     from "./opsc/opsccontracthistory.component";
import { AddOPSCCheckComponent } from "./opsc/addcheck.component";
import { AddOPSCStatementComponent } from "./opsc/addopscstatement.component";
import { OPSCForwardStatement } from "./opsc/opscforwardstatement.component";
import { OPSCViewStatementModal } from "./opsc/opscviewstatementmodal.component";
import { OPSCContractReport } from "./opsc/opsccontractreport.component";

import { ASRRulesComponent } from "./asr/asrrules.component";
import { ASRExceptionsComponent } from "./asr/asrexceptions.component";
import { ASRExclusionsComponent } from "./asr/asrexclusions.component";
import { ASRListQueueComponent } from "./asr/asrlistqueue.component";







@NgModule({
    declarations: [
        SetupContractComponent,
        PaymentLetterTemplatesComponent, PaymentMaintainClausesComponent, PaymentListClausesComponent, SetupContractStmtFrequencyComponent,
        SetupcontractHistoryComponent, SetupContractStmtProcOrderComponent, AdjustmentReportComponent,
        SetupContractTerritoryHierarchyComponent, SetupContractActiveFrequencyComponent, SetupContractAdjustmentReportComponent, SetupAdjustmentsComponent,
        SetupContractSnapshotComponent, ContractComponent,
        SetupContractCommentsComponent, SetupContractHoldComponent, GroupComponent, PayeeComponent, RevisionComponent, GroupProductComponent, CCsComponent,
        BCCComponent, FSOComponent, ParticipantComponent,
        SetupStmtItemHierRoyaltyRateComponent, SetupStmtItemHierFeesComponent, ItemHierDrillDownComponent, ItemHierAdjustmentHistoryComponent,
        SetupTemplatesComponent, SetupTemplatesTerrTemplateComponent, SetupTemplatesFeeTemplateComponent, SetupAdjustmentItemListComponent,
        SetupTemplatesTerrTemplateTerritoryComponent, TemplateTerritoryComponent, SetupTemplatesStmtWizardOrderComponent,
        SetupTempListMgmtExceptionReport,
        SetupTemplatesTerrTemplateTerritoryComponent, TemplateTerritoryComponent, SetupTemplatesTerrTemplateMgmtComponent,
        SetupTemplatesListMgmtComponent, StmtChangeCalculateReasonComponent,
        BatchRequestListQueueComponent, PictureAnalysisResidualsComponent, PictureAnalysisFiltersComponent, StmtProcessStmtsComponent, PictureAnalysisProductReportComponent, PictureAnalysisFiltersIncludeExcludeComponent, BatchRequestModifyQueueComponent, BatchRequestViewStatusComponent, BatchRequestListQueueViewLogComponent, BatchRequestsRequestComponent, BatchRequestViewErrorsComponent, RouteQueueComponent, RouteContractComponent,
        ParticipationComponent, RouteQueueUpdateActivity, AdjustmentReportCoverLetterComponent, AdjustmentReportCoverLetterListClausesComponent, SetupTempFeeItemComponent, RouteApprovalReassignComponent, RouteApprovalAssignOTSComponent, RouteContractRouteComponent, RouteQueueApprovalStmtComponent, RouteQueueUpdateIncomingPayment, RouteQueueContractRouting, RouteQueueBatchRequest, OPSCStatementQueueComponent, OPSCContractsComponent,
        OPSCContractHistoryComponent, AddOPSCCheckComponent, AddOPSCStatementComponent, OPSCForwardStatement, OPSCViewStatementModal, OPSCContractReport,
        ASRExclusionsComponent, ASRExceptionsComponent, ASRRulesComponent, ASRListQueueComponent

    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule, ParticipationCommonModule, 
        RouterModule.forChild([
            { path: '', component: ParticipationComponent },
            { path: 'setup-contract', component: SetupContractComponent },
            { path: 'setup-adjustments', component: SetupAdjustmentsComponent },
            { path: 'setup-stmt', loadChildren: './setupstmt/setupstmt.module#SetupStmtModule' },
            { path: 'setup-contract-stmt-frequency', component: SetupContractStmtFrequencyComponent },
            { path: 'setup-contract-stmt-wizard', loadChildren: './setupcontractstatementwizard/stmtwizardassigntemplates.module#StmtWizardAssignTemplatesModule' },
            { path: 'setup-contract-history', component: SetupcontractHistoryComponent },
            { path: 'setup-contract-stmt-proc-order', component: SetupContractStmtProcOrderComponent },
            { path: 'setup-contract-terrhierarchy', component: SetupContractTerritoryHierarchyComponent },
            { path: 'setup-contract-active-frequency', component: SetupContractActiveFrequencyComponent },
            { path: 'setup-contract-adjustment-report', component: SetupContractAdjustmentReportComponent },
            { path: 'stmt-view-print', component: SetupContractAdjustmentReportComponent },
            { path: 'setup-stmt-conversion', loadChildren: './setupstmt/stmtconversion.module#StmtConversionModule' },
            { path: 'setup-stmt-format', loadChildren: './setupstmt/stmtformat.module#StmtFormatModule' },
            { path: 'setup-stmt-itemhierarchy', loadChildren: './setupstmtitemhierarchy/setupstmtitemhierarchy.module#StmtItemHierarchyModule' },
            { path: 'setup-contract-net-stmt-terms', loadChildren: './setupcontractstatementwizard/stmtwizardnetstmtterms.module#StmtWizardNetStmtTermsModule' },
            { path: 'setup-contract-net-stmt-terms/loadF', loadChildren: './setupcontractstatementwizard/stmtwizardnetstmtterms.module#StmtWizardNetStmtTermsModule' },
            { path: 'setup-contract-net-stmt-terms/loadR', loadChildren: './setupcontractstatementwizard/stmtwizardnetstmtterms.module#StmtWizardNetStmtTermsModule' },
            { path: 'setup-contract-royalty-rate-override', loadChildren: './setupcontractstatementwizard/stmtwizardroyaltyrateoverride.module#StmtWizardRoyaltyRateOverrideModule' },
            { path: 'setup-contract-comments', component: SetupContractCommentsComponent },
            { path: 'setup-contract-hold', component: SetupContractHoldComponent },
            { path: 'setup-contract-gross-stmt-terms', loadChildren: './setupcontractstatementwizard/stmtwizardgrossstmtterms.module#StmtWizardGrossStmtTermsModule' },
            { path: 'setup-contract-breakeven', loadChildren: './setupcontractstatementwizard/stmtwizardcontractstmt.module#StmtWizardContractStmtModule' },
            { path: 'setup-contract-break-part-share', loadChildren: './setupcontractstatementwizard/stmtwizardpartshare.module#StmtWizardPartShareModule' },
            { path: 'setup-contract-finalize', loadChildren: './setupcontractstatementwizard/stmtwizardfinalize.module#StmtWizardFinalizeModule' },
            { path: 'setup-contract-bonus-list', loadChildren: './setupcontractstatementwizard/stmtwizardbonus.module#StmtWizardBonusModule' },
            { path: 'setup-contract-breakbonus', loadChildren: './setupcontractstatementwizard/stmtwizardbreakbonus.module#StmtWizardBreakBonusModule' },
            { path: 'setup-contract-stmt-tv', loadChildren: './setupcontractstatementwizard/stmtwizardcontractstmttv.module#ContractStatementTVModule' },
            { path: 'payment-lettertemplates', component: PaymentLetterTemplatesComponent },
            { path: 'payment-lettertemplates-maintainclauses', component: PaymentMaintainClausesComponent },
            { path: 'payment-lettertemplates-listclauses', component: PaymentListClausesComponent },
            { path: 'setup-stmt-schdahierarchy', loadChildren: './setupstmt/schdahierarchy.module#SetupStmtSchdAHierarchyModule' },
            { path: 'setup-stmt-schdahierarchy-columnorder', loadChildren: './setupstmt/schdahierarchycolumnorder.module#SetupStmtSchdAHierarchyColumnOrderModule' },
            { path: 'setup-stmt-schdahierarchy-roworder', loadChildren: './setupstmt/schdahierarchyroworder.module#SetupStmtSchdAHierarchyRowOrderModule' },
            { path: 'setup-stmt-itemhierarchy-royaltyrate', component: SetupStmtItemHierRoyaltyRateComponent },
            { path: 'setup-stmt-format-excludes', loadChildren: './setupstmt/stmtformatexcludes.module#SetupStmtFormatExcludesModule' },
            { path: 'setup-stmt-itemhierarchy-fees', component: SetupStmtItemHierFeesComponent },
            { path: 'setup-stmt-itemsnapshot', loadChildren: './setupstmt/setupstmtitemsnapshot.module#SetupStmtItemSnapshotModule' },
            { path: 'setup-stmt-itemhierarchy-drilldown', component: ItemHierDrillDownComponent },
            { path: 'setup-stmt-3rdParty', loadChildren: './setupstmt/setupstmtthirdpartyparticipations.module#SetupStmtThirdPartyParticipationsModule' },
            { path: 'setup-stmt-itemhierarchy-adjustment-history', component: ItemHierAdjustmentHistoryComponent },
            { path: 'setup-templates', component: SetupTemplatesComponent },
            { path: 'setup-templates-terr-template', component: SetupTemplatesTerrTemplateComponent },
            { path: 'setup-templates-fee-template', component: SetupTemplatesFeeTemplateComponent },
            { path: 'setup-stmt-conversion-source-update', loadChildren: './setupstmt/setupstmtconversionsourceupdate.module#SetupStmtConversionSourceUpdateModule' },
            { path: 'setup-adjustments-item-list', component: SetupAdjustmentItemListComponent },
            { path: 'setup-picture-analysis', loadChildren: './setuppictureanalysis/setuppictureanalysislanding.module#SetupPictureAnalysisLandingModule' },
            { path: 'setup-picture-analysis-schedule1A', loadChildren: './setuppictureanalysis/setuppictureanalysisschedule.module#SetupPictureAnalysisScheduleModule' },
            { path: 'setup-picture-analysis-schedule1B', loadChildren: './setuppictureanalysis/setuppictureanalysisschedule.module#SetupPictureAnalysisScheduleModule' },
            { path: 'setup-picture-analysis-schedule1', loadChildren: './setuppictureanalysis/setuppictureanalysisschedule.module#SetupPictureAnalysisScheduleModule' },
            { path: 'setup-picture-analysis-prof-analysis', loadChildren: './setuppictureanalysis/setuppictureanalysisprofanalysis.module#SetupPictureAnalysisProfAnalysisModule' },
            { path: 'setup-templates-terr-template-territory', component: SetupTemplatesTerrTemplateTerritoryComponent },
            { path: 'setup-picture-analysis-headings', loadChildren: './setuppictureanalysis/setuppictureanalysisheadings.module#SetupPictureAnalysisHeadingsModule' },
            { path: 'setup-templates-stmt-wizard-order', component: SetupTemplatesStmtWizardOrderComponent },
            { path: 'setup-templates-terr-template-mgmt', component: SetupTemplatesTerrTemplateMgmtComponent },
            { path: 'stmt-incoming-group', loadChildren: './stmtincominggroup/stmtincominggroup.module#StmtIncomingGroupModule' },
            { path: 'stmt-incoming-active-frequency', loadChildren: './stmtincominggroup/stmtincomingactivefrequency.module#StmtIncomingActiveFrequencyModule' },
            { path: 'stmt-incoming-view-payment', loadChildren: './stmtincominggroup/stmtincomingviewpymt.module#StmtIncomingViewPaymentModule' },
            { path: 'setup-templates-list-mgmt', component: SetupTemplatesListMgmtComponent },
            { path: 'stmt-chng-calc-reason', component: StmtChangeCalculateReasonComponent },
            { path: 'setup-footnotes', loadChildren: './setupfootnotes/setupfootnotes.module#SetupFootNotesModule' },
            { path: 'bat-req-list-queue', component: BatchRequestListQueueComponent },
            { path: 'pict-analysis-residuals', component: PictureAnalysisResidualsComponent },
            { path: 'pict-analysis-filters', component: PictureAnalysisFiltersComponent },
            { path: 'statements-process-statements', component: StmtProcessStmtsComponent },
            { path: 'pict-analysis-product-report', component: PictureAnalysisProductReportComponent },
            { path: 'pict-analysis-filters-include-exclude', component: PictureAnalysisFiltersIncludeExcludeComponent },
            { path: 'bat-req-modify-queue', component: BatchRequestModifyQueueComponent },
            { path: 'bat-req-list-queue-view-status', component: BatchRequestViewStatusComponent },
            { path: 'bat-req-list-queue-view-log', component: BatchRequestListQueueViewLogComponent },
            { path: 'bat-req-request', component: BatchRequestsRequestComponent },
            { path: 'bat-req-list-queue-view-errors', component: BatchRequestViewErrorsComponent },
            { path: 'stmt-incoming-payment', loadChildren: './stmtincominggroup/stmtincomingviewpymt.module#StmtIncomingViewPaymentModule' },
            { path: 'route-queue', component: RouteQueueComponent },
            { path: 'route-contract', component: RouteContractComponent },
            { path: 'route-queue-updateactivity', component: RouteQueueUpdateActivity },
            { path: 'setup-adjustmentsreport-coverletter', component: AdjustmentReportCoverLetterComponent },
            { path: 'setup-adjustmentsreport-coverletter-listclause', component: AdjustmentReportCoverLetterListClausesComponent },
            { path: 'route-history', component: SetupcontractHistoryComponent },
            { path: 'route-onhold', component: SetupContractHoldComponent },
            { path: 'setup-templates-fee-item', component: SetupTempFeeItemComponent },
            { path: 'audit-ds-drilldown', loadChildren: './auditdsdrilldown/auditdsdrilldown.module#AuditDSDrillDownModule' },
            { path: 'audit-mapping', loadChildren: './auditmapping/auditmapping.module#AuditMappingModule' },
            { path: 'opsc-statements', component: OPSCStatementQueueComponent },
            { path: 'opsc-contracts', component: OPSCContractsComponent },
            { path: 'opsc-contract-hist', component: OPSCContractHistoryComponent },
            { path: 'asr-rules', component: ASRRulesComponent },            
            { path: 'asr-exceptions', component: ASRExceptionsComponent },
            { path: 'asr-exclusions', component: ASRExclusionsComponent },
            { path: 'asr-list-queue', component: ASRListQueueComponent}
            

        ])
    ],
    exports: [
        SetupContractComponent,
        PaymentMaintainClausesComponent, PaymentListClausesComponent, SetupContractStmtFrequencyComponent,
        SetupcontractHistoryComponent, SetupContractStmtProcOrderComponent, AdjustmentReportComponent, SetupContractTerritoryHierarchyComponent, SetupContractActiveFrequencyComponent, SetupContractAdjustmentReportComponent, SetupAdjustmentsComponent,
        SetupContractSnapshotComponent, ContractComponent, SetupContractAdjustmentReportComponent, SetupAdjustmentsComponent,
        SetupContractCommentsComponent, SetupContractHoldComponent, GroupComponent, PayeeComponent, RevisionComponent, GroupProductComponent, CCsComponent,
        BCCComponent, FSOComponent, ParticipantComponent,
        SetupStmtItemHierRoyaltyRateComponent, SetupStmtItemHierFeesComponent, ItemHierDrillDownComponent, ItemHierAdjustmentHistoryComponent,
        SetupTemplatesComponent, SetupTemplatesTerrTemplateComponent, SetupTemplatesFeeTemplateComponent, SetupAdjustmentItemListComponent,
        SetupTemplatesTerrTemplateTerritoryComponent, TemplateTerritoryComponent, SetupTemplatesStmtWizardOrderComponent,
        SetupTempListMgmtExceptionReport,
        SetupTemplatesTerrTemplateTerritoryComponent, TemplateTerritoryComponent, SetupTemplatesTerrTemplateMgmtComponent,
        SetupTemplatesListMgmtComponent, StmtChangeCalculateReasonComponent,
        BatchRequestListQueueComponent, PictureAnalysisResidualsComponent, PictureAnalysisFiltersComponent, StmtProcessStmtsComponent, PictureAnalysisProductReportComponent, PictureAnalysisFiltersIncludeExcludeComponent, BatchRequestModifyQueueComponent, BatchRequestViewStatusComponent, BatchRequestListQueueViewLogComponent, BatchRequestsRequestComponent, BatchRequestViewErrorsComponent, RouteQueueComponent,
        ParticipationComponent, RouteQueueUpdateActivity, AdjustmentReportCoverLetterComponent, AdjustmentReportCoverLetterListClausesComponent, SetupTempFeeItemComponent, RouteApprovalReassignComponent, RouteApprovalAssignOTSComponent, RouteContractRouteComponent, RouteQueueApprovalStmtComponent, RouteQueueUpdateIncomingPayment, RouteQueueContractRouting, RouteQueueBatchRequest, OPSCStatementQueueComponent,
        OPSCContractsComponent, OPSCContractHistoryComponent, AddOPSCCheckComponent, AddOPSCStatementComponent, OPSCForwardStatement, OPSCViewStatementModal, OPSCContractReport,
        ASRExclusionsComponent, ASRExceptionsComponent, ASRRulesComponent, ASRListQueueComponent


    ]
})

export class ParticipationModule { }
