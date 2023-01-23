using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IBatchReqListQueueViewStatusRepository : IGenericSPRepository<BatchReqListQueueViewStatusEntity, npc_sp_par_get_batreq_viewstatus_Result> { }    
    public interface IBatchReqListQueueViewLogRepository : IGenericSPRepository<BatchReqListQueueViewLogEntity, npc_sp_par_get_batreq_viewlog_Result> { }
    public interface IBatchReqListQueueViewErrorsRepository : IGenericSPRepository<BatchReqListQueueViewErrorsEntity, npc_Sp_par_get_batreq_viewerrors_Result> { }
    public interface IBatchReqListQueueViewErrorsUpdateRepository : IGenericSPRepository<BatchReqListQueueViewErrorsEntity, npc_sp_par_upd_batreq_oktoprocess_Result> { }
}

