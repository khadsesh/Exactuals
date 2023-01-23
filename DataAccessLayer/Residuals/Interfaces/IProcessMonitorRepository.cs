using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Process Monitor
    public interface IProcessMonitorRepository : IGenericSPRepository<ProcessMonitorTreeModel, npc_sp_res_getTV_monitor_productstatus_net_Result> { }
    public interface IProcessMonitorDetailRepository : IGenericSPRepository<ProcessMonitorDetailGridModel, npc_sp_res_getTV_monitor_productstatus_net_Result> { }
    public interface IProcessMonitorProductResortRepository : IGenericSPRepository<ProcessMonitorProductResortEnitiy, npc_sp_res_getTV_monitor_product_resort_Result> { }
    public interface IProcessMonitorValidateDriverRepository : IGenericSPRepository<ProcessMonitorValidateDriverEnitiy, npc_sp_res_getTV_monitor_validate_driver_Result> { }
    public interface IProcessMonitorRejectRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_reject_Result> { }
    public interface IProcessMonitorDeferRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_defer_Result> { }
    public interface IProcessMonitorUnDeferRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_undefer_Result> { }
    public interface IProcessMonitorApproveRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_approve_Result> { }
    public interface IProcessMonitorReturnToPrepRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_return_to_prep_Result> { }
    public interface IProcessMonitorCertifyRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_certify_Result> { }
    public interface IProcessMonitorReleaseRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_release_Result> { }
    public interface IProcessMonitorCleanupRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_cleanup_results> { }
    public interface IProcessMonitorValidateRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_results> { }
    public interface IProcessMonitorValidateCleanupRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_cleanup_Result> { }
    public interface IProcessMonitorGuildReportRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_gettv_monitor_guildrptdetl_Result> { }
    public interface IProcessMonitorMergeBatchRequestRepository : IGenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_upd_guild_merge_batch_request_details_Result> { }
    public interface IProcessMonitorValidateNextDayRecordRepository : IGenericSPRepository<ProcessMonitorActionEntity, npc_sp_res_validate_nextday_record_Result> { }
    #endregion

    #region Process Monitor Offline
    public interface IProcessMonitorOfflineListRepository : IGenericSPRepository<ProcessMonitorOfflineEntity, npc_sp_res_getTV_monitor_offline_net_Result> { }
    public interface IProcessMonitorOfflineUpdateRepository : IGenericSPRepository<ProcessMonitorOfflineEntity, npc_sp_res_updTV_monitor_offline_batch_submit_Result> { }
    #endregion
}