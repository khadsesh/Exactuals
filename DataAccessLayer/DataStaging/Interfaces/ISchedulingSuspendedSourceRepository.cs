using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingSuspendedSourceRepository : IGenericSPRepository<SchedulingSuspendedSourceGridModel, npc_sp_stg_getsuspend_errors_Result> { }
    public interface ISchedulingSuspendedSourceDetailRepository : IGenericSPRepository<SchedulingSuspendedSourceEntity, npc_sp_stg_getsuspnd_errdetail_Result> { }
    public interface ISchedulingSuspendedStatusRepository : IGenericSPRepository<SuspendedStatusEntity, npc_sp_stg_getsuspnd_status_Result> { }
    public interface ISchedulingSuspendedFieldSourceColumnRepository : IGenericSPRepository<FieldSourceColumnListEntity, npc_sp_stg_getfldsrc_srcerrcollist_Result> { }
}