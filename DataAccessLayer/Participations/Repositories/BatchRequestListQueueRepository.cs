using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class BatchReqListQueueViewStatusRepository : GenericSPRepository<BatchReqListQueueViewStatusEntity, npc_sp_par_get_batreq_viewstatus_Result>, IBatchReqListQueueViewStatusRepository
    {
        public BatchReqListQueueViewStatusRepository() : base(ParProcNames.BatchReqListQueueViewStatusList)
        {
        }

        protected override List<BatchReqListQueueViewStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_batreq_viewstatus_Result> spResult)
        {
            return (from a in spResult
                    select new BatchReqListQueueViewStatusEntity
                    {
                        StatementDescription = a.stmt_Desc,
                        ProcessStatementId = a.process_Stmt_id,
                        GroupId = a.group_id,
                        ContractId = a.contract_id,
                        ContractDescription = a.contract_Desc,
                        StatementId = a.stmt_id,
                        IterationCount = a.iteration_cnt,
                        TaskDescription1 = a.task_desc1,
                        CurrentStatus = a.curstat,
                        StatementId2 = a.stmt_id2,
                        TaskDescription2 = a.task_desc2,
                        CreatedDate2 = a.created_dt2,
                        ActualSubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        Hours = a.hrs,
                        Minutes = a.mins,
                        Seconds = a.secs,
                        LastEntryDate = a.last_entry_Dt,
                        FirstEntryDate = a.first_entry_Dt,
                        PreviousEntrydate = a.prev_entry_Dt,
                        CurrentItemCode = a.cur_item_Cd,
                        DisplayDate = a.disp_Date,
                    }).ToList();
        }
    }

    public class BatchReqListQueueViewLogRepository : GenericSPRepository<BatchReqListQueueViewLogEntity, npc_sp_par_get_batreq_viewlog_Result>, IBatchReqListQueueViewLogRepository
    {
        public BatchReqListQueueViewLogRepository() : base(ParProcNames.BatchReqListQueueViewLogList)
        {
        }

        protected override List<BatchReqListQueueViewLogEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_batreq_viewlog_Result> spResult)
        {
            return (from a in spResult
                    select new BatchReqListQueueViewLogEntity
                    {
                        PartName = a.partname == null ? a.No_column_name1 : a.partname,
                        StatementDesc = a.stmt_Desc,
                        IterationNumber = a.iteration_nbr == null ? a.No_column_name2 : a.iteration_nbr,
                        TaskDesc = a.task_Desc,
                        ItemCode = a.item_cd,
                        ProcessTime = a.process_time,
                        CreatedTime = a.created_time,
                        DisplayTime = a.Disp_date,
                    }).ToList();
        }
    }

    public class BatchReqListQueueViewErrorsRepository : GenericSPRepository<BatchReqListQueueViewErrorsEntity, npc_Sp_par_get_batreq_viewerrors_Result>, IBatchReqListQueueViewErrorsRepository
    {
        public BatchReqListQueueViewErrorsRepository() : base(ParProcNames.BatchReqListQueueViewErrors)
        {
        }

        protected override List<BatchReqListQueueViewErrorsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_Sp_par_get_batreq_viewerrors_Result> spResult)
        {
            return (from a in spResult
                    select new BatchReqListQueueViewErrorsEntity
                    {
                        Contract = a.No_column_name1,
                        Statement = a.No_column_name2,
                        MsgLeave = a.error_level,
                        ItemDescription = a.item_cd,
                        ErrorMessge = a.system_code_desc,
                        Comments = a.comments,
                        ErrDate = a.err_Date
                    }).ToList();
        }
    }

    public class BatchReqListQueueViewErrorsUpdateRepository : GenericSPRepository<BatchReqListQueueViewErrorsEntity, npc_sp_par_upd_batreq_oktoprocess_Result>, IBatchReqListQueueViewErrorsUpdateRepository
    {
        public BatchReqListQueueViewErrorsUpdateRepository() : base(ParProcNames.BatchReqListQueueViewErrorsUpdate)
        {
        }
    }
}