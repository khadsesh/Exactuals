using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IItemSnapshotRepository : IGenericSPRepository<ItemSnapshotTreeModel, npc_sp_par_getset_stmtdrilldownlst_Result> { }
}
