using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class ApprovalQueueSetupRouteActivitiesController : PageController<ApprovalQueueSetupRouteActivitiesDetail>
    {
        private readonly IBLApprovalQueueSetupRouteActivities _BLLogicClass;

        public ApprovalQueueSetupRouteActivitiesController(IBLApprovalQueueSetupRouteActivities blApprovalQueueSetupRoute)
        {
            _BLLogicClass = blApprovalQueueSetupRoute;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<ApprovalQueueSetupRouteActivitiesDetail> GridSearch(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetApprovalQueueSetupRouteActivitiesList(SearchContext, message);
        }

        protected override ApprovalQueueSetupRouteActivitiesDetail GetRecordDetail(ApprovalQueueSetupRouteActivitiesDetail SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetApprovalQueueSetupRouteActivitiesHeader(SearchContext, message);
        }

        [HttpGet("[action]")]
        public ApprovalQueueSetupRouteActivitiesDetail GetApprovalQueueActivitiesDetail(ApprovalQueueSetupRouteActivitiesEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterApprovalQueueActivitiesController.GetApprovalQueueActivitiesDetail");
            ApprovalQueueSetupRouteActivitiesDetail result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetApprovalQueueSetupRouteActivitiesDetail(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Approval Queue Activities Detail Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return result;
        }

        [HttpPost("[action]")]
        public JsonResult UpdateApprovalQueueResequence([FromBody]ApprovalQueueSetupRouteActivitiesEntity updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterApprovalQueueActivitiesController.UpdateApprovalQueueRequence");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateApprovalQueueActivitiesResequence(updatedEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public ApprovalQueueActivitiesAssignRespUser GetApprovalQueueActivitiesAssignRespUserList(ApprovalQueueSetupRouteActivitiesEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterApprovalQueueActivitiesController.GetApprovalQueueActivitiesAssignRespUserList");
            ApprovalQueueActivitiesAssignRespUser result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetApprovalQueueActivitiesAssignRespUserList(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Approval Queue Activities Assign Resp User List Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return result;
        }

        [HttpPost("[action]")]
        public JsonResult UpdateApprovalQueueActivitiesAssignRespUser([FromBody]ApprovalQueueActivitiesAssignRespUser updatedEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterApprovalQueueActivitiesController.UpdateApprovalQueueRequence");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateApprovalQueueActivitiesAssignRespUser(updatedEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = BusinessUtilities.msgRecordUpdatedSuccessfully;
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        protected override void InternalUpdateNewDetails(ApprovalQueueSetupRouteActivitiesDetail newEntity, ExceptionMessage message)
        {
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AddApprovalQueueSetupRouteActivities(newEntity, message);
            }
            catch
            {
                throw;
            }
        }

        protected override ApprovalQueueSetupRouteActivitiesDetail InternalUpdateExistingDetails(ApprovalQueueSetupRouteActivitiesDetail updatedEntity, ExceptionMessage message)
        {
            try
            {
                SetUserIdentity(message);
                updatedEntity = _BLLogicClass.UpdateApprovalQueueSetupRouteActivities(updatedEntity, message);
            }
            catch
            {
                throw;
            }
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(ApprovalQueueSetupRouteActivitiesDetail deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteApprovalQueueSetupRouteActivitiesEntity(deleteEntity, message);
        }
    }
}
