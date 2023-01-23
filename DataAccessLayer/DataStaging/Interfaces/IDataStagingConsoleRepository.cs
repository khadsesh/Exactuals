using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IDataStagingConsoleRepository : IGenericSPRepository<DataStagingConsoleEntity, npc_sp_stg_getdsa_console_list_Result> { }
    public interface IDataStagingConsoleClosePeriodRepository : IGenericSPRepository<DataStagingConsoleClosePeriodEntity, npc_sp_stg_getdsa_console_list_close_period_Result> { }
    public interface IDataStagingConsoleAUDRepository : IGenericSPRepository<DataStagingConsoleEntity, npc_sp_stg_upddsa_console_list_Result> { }
    public interface IDataStagingConsoleCheckDependencyRepository : IGenericSPRepository<DataStagingConsoleCheckDependencyEntity, npc_sp_stg_upddsa_console_chk_Dependency_Result> { }
    public interface IDataStagingConsoleClosePeriodAUDRepository : IGenericSPRepository<DataStagingConsoleClosePeriodEntity, npc_sp_stg_upddsa_console_list_close_period_Result> { }
    public interface IDataStagingConsoleRoleForwardDetailRepository : IGenericSPRepository<DataStagingConsoleRollForwardDetailEntity, npc_sp_stg_getdsa_console_rollforward_detail_Result> { }
}
