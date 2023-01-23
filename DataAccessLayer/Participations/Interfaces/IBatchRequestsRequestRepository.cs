using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IBatchRequestsRequestAddRepository : IGenericSPRepository<BatchRequestsRequestEntity, npc_sp_par_upd_batreq_submit_Result> { }
}
