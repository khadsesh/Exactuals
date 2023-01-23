using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class SecurityWindowController : PageController<SecurityWindowEntity>
    {
        private readonly IBLSecurityWindow _BLLogicClass;

        public SecurityWindowController(IBLSecurityWindow blSecurityWindow)
        {
            _BLLogicClass = blSecurityWindow;
        }

        protected override List<SecurityWindowEntity> GridSearch(SecurityWindowEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchSecurityWindow(searchModel, message);
        }

        protected override SecurityWindowEntity GetRecordDetail(SecurityWindowEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetSecurityWindowDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SecurityWindowEntity newEntity, ExceptionMessage message)
        {
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.ADUSecurityWindow(newEntity, message);
            }
            catch
            {
                throw;
            }
        }

        protected override SecurityWindowEntity InternalUpdateExistingDetails(SecurityWindowEntity updatedEntity, ExceptionMessage message)
        {
            try
            {
                SetUserIdentity(message);
                updatedEntity = _BLLogicClass.ADUSecurityWindow(updatedEntity, message);
            }
            catch
            {
                throw;
            }
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(SecurityWindowEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.ADUSecurityWindow(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityWindowEntity> GetSecurityWindowAssignStatus(SecurityWindowEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityWindowController.GetSecurityWindowAssign");
            List<SecurityWindowEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetSecurityWindowAssignStatus(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security user assign/remove Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
            }
            return new MainViewModel<SecurityWindowEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult SaveSecurityWindowAssign([FromBody]SecurityWindowEntity lstSecurityWindowEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityWindowController.SaveSecurityWindowAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateWindowAssignUnAssignStatus(lstSecurityWindowEntity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record updated Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security window assign/remove Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
            }

            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateSecurityWindowAssignUnassign([FromBody]SecurityWindowEntity formData)
        {
            ExceptionMessage message = new ExceptionMessage("Enter Security Window.UpdateItemCodeGLAssignUnAssignList");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateWindowAssignUnAssignStatus(formData, message);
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
            }
            return Json(message);
        }


    }
}
