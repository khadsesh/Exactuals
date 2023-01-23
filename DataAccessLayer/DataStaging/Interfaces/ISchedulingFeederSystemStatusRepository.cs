using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingFeederSystemStatusRepository : IGenericSPRepository<SchedulingFeederSystemStatusGridModel, npc_sp_stg_getsrcst_StatusLstNw_Result> { }
    public interface ISchedulingFeederSystemStatusDetailRepository : IGenericSPRepository<FeederSystemStatusDetailEntity, npc_sp_stg_getsrcst_statusdetail_Result> { }
}
