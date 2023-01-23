using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IRouteContractListRepository : IGenericSPRepository<RouteContractGridModel, npc_sp_par_getque_conroutelst_Result> { }
    public interface IRouteContractReassignDetailRepository : IGenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroutedetail_Result> { }
    public interface IRouteContractReassignListRepository : IGenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroute_activity_lst_Result> { }
    public interface IRouteContractReassignAUDRepository : IGenericSPRepository<RouteContractReassignEntity, npc_sp_par_updque_stmtroute_apply_Result> { }
    public interface IRouteContractReassignProcessIndicatorRepository : IGenericSPRepository<RouteContractReassignEntity, npc_sp_par_getque_stmtroute_processind_Result> { }
    public interface IRouteContractAssignOTSAUDRepository : IGenericSPRepository<RouteContractAssignOTSEntity, npc_sp_par_updque_OTSroute_apply_Result> { }
    public interface IRouteContractRouteListRepository : IGenericSPRepository<RouteContractRouteEntity, npc_sp_par_getque_con_reroute_Result> { }
    public interface IRouteContractRouteAUDRepository : IGenericSPRepository<RouteContractRouteEntity, npc_sp_par_updque_con_reroute_Result> { }
    public interface IRouteContractAssignProcessMgrAUDRepository : IGenericSPRepository<RouteContractEntity, npc_sp_par_updque_assign_grp_to_processing_manager_Result> { }
}

