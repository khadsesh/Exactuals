using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingSourceStatusRepository : IGenericSPRepository<SchedulingSourceStatusGridModel, npc_sp_stg_getsrcst_StatusLstNw_Result>{}
    public interface ISchedulingSourceStatusDetailRepository : IGenericSPRepository<SchedulingSourceStatusEntity, npc_sp_stg_getsrcst_statusdetail_Result> { }
}
