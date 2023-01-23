using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface IDataStagingRequestStatusRepository : IGenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_getdsa_console_request_list_Result> { }
    public interface IDataStagingRequestStatusAUDModeRepository : IGenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_upddsa_console_list_change_mode_Result> { }
    public interface IDataStagingRequestStatusAUDStatusRepository : IGenericSPRepository<DataStagingRequestStatusEntity, npc_sp_stg_upddsa_console_list_change_status_Result> { }
    public interface IDataStagingRequestStatusErrorRepository: IGenericSPRepository<DataStagingRequestStatusErrorEntity, npc_sp_stg_getdsa_console_req_error_list_Result> { }
}
