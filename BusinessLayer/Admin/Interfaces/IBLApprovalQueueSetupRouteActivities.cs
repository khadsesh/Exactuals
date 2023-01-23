using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLApprovalQueueSetupRouteActivities
    {
        List<ApprovalQueueSetupRouteActivitiesDetail> GetApprovalQueueSetupRouteActivitiesList(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message);
        ApprovalQueueSetupRouteActivitiesDetail GetApprovalQueueSetupRouteActivitiesHeader(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message);
        ApprovalQueueSetupRouteActivitiesDetail GetApprovalQueueSetupRouteActivitiesDetail(ApprovalQueueSetupRouteActivitiesEntity SearchContext, ExceptionMessage message);
        void UpdateApprovalQueueActivitiesResequence(ApprovalQueueSetupRouteActivitiesEntity entity, ExceptionMessage message);
        ApprovalQueueActivitiesAssignRespUser GetApprovalQueueActivitiesAssignRespUserList(ApprovalQueueSetupRouteActivitiesEntity SearchContext, ExceptionMessage message);
        void UpdateApprovalQueueActivitiesAssignRespUser(ApprovalQueueActivitiesAssignRespUser entity, ExceptionMessage message);
        void AddApprovalQueueSetupRouteActivities(ApprovalQueueSetupRouteActivitiesDetail updateEntity, ExceptionMessage message);
        ApprovalQueueSetupRouteActivitiesDetail UpdateApprovalQueueSetupRouteActivities(ApprovalQueueSetupRouteActivitiesDetail updateEntity, ExceptionMessage message);
        ApprovalQueueSetupRouteActivitiesDetail DeleteApprovalQueueSetupRouteActivitiesEntity(ApprovalQueueSetupRouteActivitiesDetail deleteEntity, ExceptionMessage message);
    }
}
