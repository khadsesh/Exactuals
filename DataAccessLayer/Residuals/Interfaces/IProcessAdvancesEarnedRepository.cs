using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface IProcessAdvancesEarnedListRepository : IGenericSPRepository<ProcessAdvancesEarnedGridModel, npc_sp_res_getTV_talent_advance_Result> { }
}