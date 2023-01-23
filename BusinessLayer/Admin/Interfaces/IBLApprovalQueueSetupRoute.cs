using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLApprovalQueueSetupRoute
    {
        List<ApprovalQueueSetupRouteEntity> GetApprovalQueueSetupRouteList(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message);
        ApprovalQueueSetupRouteEntity GetApprovalQueueSetupRouteDetail(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message);
        void AddApprovalQueueSetupRoute(ApprovalQueueSetupRouteEntity entity, ExceptionMessage message);
        ApprovalQueueSetupRouteEntity UpdateApprovalQueueSetupRoute(ApprovalQueueSetupRouteEntity entity, ExceptionMessage message);
        ApprovalQueueSetupRouteEntity DeleteApprovalQueueSetupRouteEntity(ApprovalQueueSetupRouteEntity deleteEntity, ExceptionMessage message);
    }
}
