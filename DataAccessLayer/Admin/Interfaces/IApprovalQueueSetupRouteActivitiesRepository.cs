using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IApprovalQueueSetupRouteActivitiesRepository : IGenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_getque_routeactivitylist_Result> { }
    public interface IApprovalQueueSetupRouteActivitiesDetailRepository : IGenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_getque_routeactivitydetail_Result> { }
    public interface IApprovalQueueActivitiesAssignRespUserRepository : IGenericSPRepository<ApprovalQueueActivitiesAssignRespUser, npc_sp_com_getque_routeactivity_dept_user_Result> { }
    public interface IApprovalQueueActivitiesAssignRespUserAUDRepository : IGenericSPRepository<ApprovalQueueActivitiesAssignRespUser, npc_sp_com_updque_routeactivity_dept_user_Result> { }
    public interface IApprovalQueueSetupRouteActivitiesAUDRepository : IGenericSPRepository<ApprovalQueueSetupRouteActivitiesDetail, npc_sp_com_updque_routeactivitydetail_Result> { }
    public interface IApprovalQueueActivitiesReseqenceRepository : IGenericSPRepository<ApprovalQueueSetupRouteActivitiesEntity, npc_sp_com_updque_routeactivityseq_Result> { }
}
