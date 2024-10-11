using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System;
using static BusinessLayer.Common.BusinessUtilities;
using DataAccessLayer.Participations.Repositories;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLBatchRequestModifyQueue : IBLBatchRequestModifyQueue
    {
        private readonly IBatchRequestModifyQueueListRepository _BatchRequestModifyQueueListRepo;
        private readonly IBatchRequestModifyQueueUpdateRepository _BatchRequestModifyQueueUpdateRepo;
        private readonly IBatchRequestModifyQueueUpdateUserPriorityRepository _BatchRequestModifyQueueUpdateUserPriorityRepo;
        private readonly IBatchRequestModifyQueueResequenceRepository _BatchRequestModifyQueueResequenceRepo;
        private readonly IBatchRequestModifyQueueDeleteRepository _BatchRequestModifyQueueDeleteRepo;

        public BLBatchRequestModifyQueue(IBatchRequestModifyQueueListRepository BatchRequestModifyQueueListRepo, IBatchRequestModifyQueueUpdateRepository BatchRequestModifyQueueUpdateRepo, IBatchRequestModifyQueueUpdateUserPriorityRepository BatchRequestModifyQueueUpdateUserPriorityRepo, IBatchRequestModifyQueueResequenceRepository BatchRequestModifyQueueResequenceRepo, IBatchRequestModifyQueueDeleteRepository BatchRequestModifyQueueDeleteRepo)
        {
            _BatchRequestModifyQueueListRepo = BatchRequestModifyQueueListRepo;
            _BatchRequestModifyQueueUpdateRepo = BatchRequestModifyQueueUpdateRepo;
            _BatchRequestModifyQueueUpdateUserPriorityRepo = BatchRequestModifyQueueUpdateUserPriorityRepo;
            _BatchRequestModifyQueueResequenceRepo = BatchRequestModifyQueueResequenceRepo;
            _BatchRequestModifyQueueDeleteRepo = BatchRequestModifyQueueDeleteRepo;
        }

        public List<BatchRequestModifyQueueEntity> GetRecordList(BatchRequestModifyQueueEntity searchContext, ExceptionMessage message)
        {
            List<BatchRequestModifyQueueEntity> modelData = new List<BatchRequestModifyQueueEntity>();
            modelData = _BatchRequestModifyQueueListRepo.GetSPData(new
            {
                @pdept_cd = searchContext.DeptartmentCode,
                @pgroupid = searchContext.GroupId,
                @pproductid = searchContext.ProductId,
                @pdayid = searchContext.DayId,
                @puserid = searchContext.UserId,
                @Pproc_Status = searchContext.ProcessStatus,
                @prequest_Date = searchContext.RequestDateId,
                @pdispall = searchContext.DisplayAll,
                @processmode = searchContext.ProcessMode
            }, message).EntityList;
            modelData.ForEach(d => { d.currentUser = searchContext.currentUser; });
            return ((searchContext.RequestDateId == null && searchContext.DisplayAll != (int)BatchReqListQueueMode.Modify) ? modelData.Where(d => DateTime.Parse(d.CreatedDate) >= DateTime.Now.AddMonths(-1)).ToList() : modelData);
        }
        public BatchRequestModifyQueueEntity Delete(BatchRequestModifyQueueEntity deleteEntity, ExceptionMessage message)
        {
            return _BatchRequestModifyQueueDeleteRepo.SaveUpdateDeleteSPData(new { @request_id = deleteEntity.RequestId }, message).Entity;

        }
        public BatchRequestModifyQueueEntity Update(BatchRequestModifyQueueEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.Mode == "UserPriority")
            {
                return _BatchRequestModifyQueueUpdateUserPriorityRepo.SaveUpdateDeleteSPData(new
                {
                    @puserid = updateEntity.UserId,
                    @puserpriority = updateEntity.Priority,
                    @ptmpuserpriority = updateEntity.TempPriority
                }, message).Entity;
            }
            else if (updateEntity.Mode == "Resequence")
            {
                return _BatchRequestModifyQueueResequenceRepo.SaveUpdateDeleteSPData(new
                {
                    @pos_String = updateEntity.PositionStr,
                    @reqids_String = updateEntity.RequestListStr
                }, message).Entity;
            }
            else
                return _BatchRequestModifyQueueUpdateRepo.SaveUpdateDeleteSPData(new
                {
                    @preq_id = updateEntity.RequestListStr,
                    @pgroupid = updateEntity.GroupId,
                    @pdayid = updateEntity.DayDt,
                    @puserid = updateEntity.UserId,
                    @pdept_cd = updateEntity.DeptartmentCode,
                    @pproduct_id = updateEntity.ProductId,
                    @psch1_ind = updateEntity.Sch1Indicator,
                    @pprof_ind = updateEntity.ProfIndicator,
                    @precon_ind = updateEntity.ReconIndicator,
                    @padj_ind = updateEntity.AdjIndicator,
                    @pcalc_Stmt_ind = updateEntity.CalcStmtIndicator,
                    @pTempl_Analysis_ind = updateEntity.TemplAnalysisIndicator,
                    @pforce_recalc_ind = updateEntity.ForceRecalcIndicator,
                    @pprocess_mode = updateEntity.ProcessMode,
                    @preq_Status = updateEntity.ProcessStatus,
                    @phold_ind = updateEntity.HoldIndicator,
                    @ppriority = updateEntity.Priority,
                    @pstmtstr = updateEntity.StmtStr,
                    @Presiduals_calc_ind = updateEntity.ResidualsCalcIndicator,
                    @PHVactivity_calc_ind = updateEntity.HVactivityCalcIndicator,
                    @pcontract_test_product_id = updateEntity.ContractTestProductId,
                    @pcontract_test_day_id = updateEntity.ContractTestDayId,
                    @pchild_prod_ind = updateEntity.ChildProdIndicator,
                    @Pcost_recon_rpt_ind = updateEntity.CostReconRptIndicator,
                    @Pdrilldown_rpt_ind = updateEntity.DrilldownRptIndicator,
                    @PPreload_rptdata_ind = updateEntity.PreloadRptdataIndicator,
                }, message).Entity;
        }
    }
}
