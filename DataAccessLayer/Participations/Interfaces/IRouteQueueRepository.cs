using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IRouteQueueListRepository : IGenericSPRepository<RouteQueueGridModel, npc_sp_par_getque_routelst_Result> { }
    public interface IRouteQueueReworkAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_rework_Result> { }
    public interface IRouteQueueRouteToSetupAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_reroute_setup_Result> { }
    public interface IRouteQueueApproveAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_approve_Result> { }
    public interface IRouteQueueReworkIncomingGroupAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updstmt_incoming_rework_Result> { }
    public interface IRouteQueueDoneAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_done_Result> { }
    public interface IRouteQueueProcessSubmitAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_batreq_submit_Result> { }
    public interface IRouteQueueApprovalStmtListRepository : IGenericSPRepository<RouteQueueApprrovalStmtEntity, npc_sp_par_getque_stmtlst_Result> { }
    public interface IRouteQueueUpdateIncomingStatusRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updstmt_incoming_status_Result> { }
    public interface IRouteQueueContractRoutingAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_apply_Result> { }
    public interface IRouteQueueUltimateAUDRepository : IGenericSPRepository<RouteQueueEntity, npc_sp_par_updque_conroute_approve_ult_Result> { }
    public interface IRouteQueueHistoricPymtCheckListRepository : IGenericSPRepository<RouteQueueHistoricPymtCheckEntity, npc_sp_par_get_hist_pymt_check_details_Result> { }
}

