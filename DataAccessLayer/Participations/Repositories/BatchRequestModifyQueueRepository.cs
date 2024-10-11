using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class BatchRequestModifyQueueListRepository : GenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_get_batreq_list_Result>, IBatchRequestModifyQueueListRepository
    {
        public BatchRequestModifyQueueListRepository() : base(ParProcNames.BatchRequestModifyQueueList)
        {
        }
        protected override List<BatchRequestModifyQueueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_batreq_list_Result> spResult)
        {
            return (from a in spResult
                    select new BatchRequestModifyQueueEntity
                    {
                        Position = a.position,
                        RequestIdFormat = a.request_id_format,
                        Title = a.title,
                        DayDt = a.day_Dt,
                        CreatedDate = a.created_Dt,
                        Createdby = a.created_by,
                        StatusDesc = a.status_Desc,
                        Comments = a.comments,
                        ProcessTime = a.process_time,
                        RequestId = a.request_id,
                        RequestPriority = a.request_priority,
                        HoldInd = a.hold_ind,
                        ActualSubmitDate = a.actual_submit_dt,
                        CompletedDate = a.completed_dt,
                        GroupId = a.group_id,
                        ProcessMode = a.process_mode
                    }).ToList();
        }
    }

    public class BatchRequestModifyQueueUpdateRepository : GenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_submit_Result>, IBatchRequestModifyQueueUpdateRepository
    {
        public BatchRequestModifyQueueUpdateRepository() : base(ParProcNames.BatchRequestModifyQueueUpdate)
        {
        }
    }

    public class BatchRequestModifyQueueUpdateUserPriorityRepository : GenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_submit_Result>, IBatchRequestModifyQueueUpdateUserPriorityRepository
    {
        public BatchRequestModifyQueueUpdateUserPriorityRepository() : base(ParProcNames.BatchRequestModifyQueueUpdateUserPriority)
        {
        }
    }

    public class BatchRequestModifyQueueResequenceRepository : GenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_submit_Result>, IBatchRequestModifyQueueResequenceRepository
    {
        public BatchRequestModifyQueueResequenceRepository() : base(ParProcNames.BatchRequestModifyQueueResequencePriority)
        {
        }
    }

    public class BatchRequestModifyQueueDeleteRepository : GenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_del_batchreq_Result>, IBatchRequestModifyQueueDeleteRepository
    {
        public BatchRequestModifyQueueDeleteRepository() : base(ParProcNames.BatchRequestModifyQueueDelete)
        {
        }
    }
}