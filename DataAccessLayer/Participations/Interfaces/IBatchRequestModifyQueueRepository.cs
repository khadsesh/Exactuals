using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IBatchRequestModifyQueueListRepository : IGenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_get_batreq_list_Result> { }
    public interface IBatchRequestModifyQueueUpdateRepository : IGenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_submit_Result> { }
    public interface IBatchRequestModifyQueueUpdateUserPriorityRepository : IGenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_assign_usrpriority_Result> { }
    public interface IBatchRequestModifyQueueResequenceRepository : IGenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_upd_batreq_Resequence_Result> { }

    public interface IBatchRequestModifyQueueDeleteRepository : IGenericSPRepository<BatchRequestModifyQueueEntity, npc_sp_par_del_batchreq_Result> { }
}
