using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface ISetupAdjustmentsRepository : IGenericSPRepository<SetupAdjustmentsEntity, npc_sp_par_getstmt_adjlst_Result> { }
    public interface ISetupAdjustmentItemListRepository : IGenericSPRepository<SetupAdjustmentItemListEntity, npc_sp_par_getstmt_adjitmlst_Result> { }
}
