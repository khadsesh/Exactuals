using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IApprovalQueueSetupRouteRepository : IGenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_getque_routelst_Result> { }
    public interface IApprovalQueueSetupRouteDetailRepository : IGenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_getque_routedetail_Result> { }
    public interface IApprovalQueueSetupRouteAUDRepository : IGenericSPRepository<ApprovalQueueSetupRouteEntity, npc_sp_com_updque_routedetail_Result> { } 
}
