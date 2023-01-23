using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
namespace BusinessLayer.Participations.BLClasses
{
    #region Batch Requests 
    public class BLBatchRequestsRequest : IBLBatchRequestsRequest
    {
        private readonly IBatchRequestsRequestAddRepository _BatchRequestsRequestAddRepo;

        public BLBatchRequestsRequest(IBatchRequestsRequestAddRepository BatchRequestsRequestAddRepo)
        {
            _BatchRequestsRequestAddRepo = BatchRequestsRequestAddRepo;
        }

        public void Add(BatchRequestsRequestEntity newEntity, ExceptionMessage message)
        {
            _BatchRequestsRequestAddRepo.SaveUpdateDeleteSPData(
                new
                {
                    @preq_id = newEntity.ReqId,
                    @pgroupid = newEntity.GroupId,
                    @pdayid = newEntity.PeriodDateFormatted,
                    @puserid = newEntity.UserId,
                    @pdept_cd = newEntity.ParticipationSectionCode,
                    @pproduct_id = newEntity.ProductId,
                    @psch1_ind = newEntity.ProductReportIndicator ? 1 : 0,
                    @pprof_ind = 0,
                    @precon_ind = newEntity.DataStagingReconcilationIndicator ? 1 : 0,
                    @padj_ind = newEntity.AdjustmentIndicator ? 1 : 0,
                    @pcalc_Stmt_ind = newEntity.CalcStmtIndicator ? 1 : 0,
                    @pTempl_Analysis_ind = newEntity.TemplAnalysisIndicator ? 1 : 0,
                    @pforce_recalc_ind = newEntity.ForceRecalcIndicator ? 1 : 0,
                    @pprocess_mode = newEntity.ProcessMode,
                    @preq_Status = newEntity.ReasonCode,
                    @phold_ind = 0,
                    @ppriority = DBNull.Value,
                    @pstmtstr = DBNull.Value,
                    @Presiduals_calc_ind = newEntity.ResidualsCalcIndicator ? 1 : 0,
                    @PHVactivity_calc_ind = newEntity.HVActivityCalcIndicator ? 1 : 0,
                    @pcontract_test_product_id = DBNull.Value,
                    @pcontract_test_day_id = DBNull.Value,
                    @pchild_prod_ind = newEntity.IncludeRelatedProdIndicator ? 1 : 0,
                    @Pcost_recon_rpt_ind = newEntity.ReconcilationReportIndicator ? 1 : 0,
                    @Pdrilldown_rpt_ind = newEntity.DrilldownReportIndicator ? 1 : 0,
                    @PPreload_rptdata_ind = newEntity.StatementPackageReportIndicator ? 1 : 0
                }, false, message);
        }
    }
    #endregion
}
