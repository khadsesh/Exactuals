using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;

namespace DataAccessLayer.Participations.Repositories
{
    public class BatchRequestsRequestAddRepository : GenericSPRepository<BatchRequestsRequestEntity, npc_sp_par_upd_batreq_submit_Result>, IBatchRequestsRequestAddRepository
    {
        public BatchRequestsRequestAddRepository() : base(ParProcNames.BatchRequestsRequestAdd)
        {
        }
    }
}
