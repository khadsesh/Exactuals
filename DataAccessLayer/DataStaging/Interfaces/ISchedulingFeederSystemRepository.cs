using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingFeederSystemRepository : IGenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_getfdr_syslst_Result> { }
    public interface ISchedulingFeederSystemDetailRepository : IGenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_getfdr_systemdetail_Result> { }
    public interface ISchedulingFeederSystemAUDRepository : IGenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_updfdr_systemdetail_Reuslt> { }
}