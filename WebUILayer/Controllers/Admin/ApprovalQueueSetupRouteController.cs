using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class ApprovalQueueSetupRouteController : PageController<ApprovalQueueSetupRouteEntity>
    {
        private readonly IBLApprovalQueueSetupRoute _BLLogicClass;

        public ApprovalQueueSetupRouteController(IBLApprovalQueueSetupRoute blApprovalQueueSetupRoute)
        {
            _BLLogicClass = blApprovalQueueSetupRoute;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<ApprovalQueueSetupRouteEntity> GridSearch(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetApprovalQueueSetupRouteList(SearchContext, message);
        }

        protected override ApprovalQueueSetupRouteEntity GetRecordDetail(ApprovalQueueSetupRouteEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetApprovalQueueSetupRouteDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(ApprovalQueueSetupRouteEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddApprovalQueueSetupRoute(newEntity, message);
        }

        protected override ApprovalQueueSetupRouteEntity InternalUpdateExistingDetails(ApprovalQueueSetupRouteEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateApprovalQueueSetupRoute(updatedEntity, message);

            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(ApprovalQueueSetupRouteEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteApprovalQueueSetupRouteEntity(deleteEntity, message);
        }
    }
}
