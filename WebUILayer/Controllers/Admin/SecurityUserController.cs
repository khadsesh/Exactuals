using BusinessLayer.Admin.Interfaces;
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
    public class SecurityUserController : PageController<SecurityUserEntity>
    {
        private readonly IBLSecurityUser _BLLogicClass;

        public SecurityUserController(IBLSecurityUser blSecurityUser)
        {
            _BLLogicClass = blSecurityUser;
        }

        protected override List<SecurityUserEntity> GridSearch(SecurityUserEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchSecurityUser(SearchContext, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityUserEntity> LoadSecurityUserAssign(SecurityUserEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.LoadSecurityUserAssign");
            List<SecurityUserEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.SearchSecurityUserAssign(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security user assign/remove Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityUserEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult SaveSecurityUserAssign([FromBody]List<SecurityUserEntity> lstSecurityUserEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.SaveSecurityUserAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AddRemoveSecurityUserAssign(lstSecurityUserEntity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security user assign/remove Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateSecurityUserContract([FromBody]SecurityUserEntity securityUserEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.UpdateSecurityUserContract");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateSecurityUserContract(securityUserEntity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security contract Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateSecurityUserResidualContract([FromBody]SecurityUserEntity securityUserEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.UpdateSecurityUserResidualContract");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateSecurityUserResidualContract(securityUserEntity, message);

                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security contract residual Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        protected override SecurityUserEntity GetRecordDetail(SecurityUserEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchSecurityUserDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(SecurityUserEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddSecurityUser(newEntity, message);
        }

        protected override SecurityUserEntity InternalUpdateExistingDetails(SecurityUserEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateSecurityUser(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SecurityUserEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteSecurityUserThroughEntity(deleteEntity, message);
        }
    }
}
