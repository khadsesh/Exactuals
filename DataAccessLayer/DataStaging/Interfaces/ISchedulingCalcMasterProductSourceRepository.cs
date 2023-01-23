using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingCalcMasterProductAndSourceRepository : IGenericSPRepository<SchedulingCalcMasterProductAndSourceEntity, npc_sp_stg_ProdGrpSel_Result> { }
    public interface ISchedulingCalcMasterProductAndSourceAUDRepository : IGenericSPRepository<SchedulingCalcMasterProductAndSourceEntity, npc_sp_stg_ProdGrpSave_Result> { }
}
