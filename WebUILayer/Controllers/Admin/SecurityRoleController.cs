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
    public class SecurityRoleController : PageController<SecurityRoleEntity>
    {
        private readonly IBLSecurityRole _BLLogicClass;

        public SecurityRoleController(IBLSecurityRole blSecurityRole)
        {
            _BLLogicClass = blSecurityRole;
        }

        protected override SecurityRoleEntity GetRecordDetail(SecurityRoleEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SecurityRoleEntity> GridSearch(SecurityRoleEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalDeleteDetailsById(SecurityRoleEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteSecurityRole(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(SecurityRoleEntity newEntity, ExceptionMessage message)
        {

            SetUserIdentity(message);
            _BLLogicClass.AddSecurityRole(newEntity, message);
        }

        protected override SecurityRoleEntity InternalUpdateExistingDetails(SecurityRoleEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateSecurityRole(updatedEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityRoleEntity> GetSecurityRoles(SecurityRoleEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterSecurityRoleController.GetMarketCodeList");
            List<SecurityRoleEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetSecurityRoles(searchModel, message);
                RebuildKeys(result);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Market code list failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityRoleEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityRoleEntity> GetSecurityRoleDetail(SecurityRoleEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityRoleController.GetSecurityRoleDetail");
            SecurityRoleEntity result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetSecurityRoleDetail(entity, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Stakeholder Address failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityRoleEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityRoleEntity> GetSecurityRoleAssign(SecurityRoleEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityRoleController.GetSecurityRoleAssign");
            List<SecurityRoleEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetSecurityRoleAssign(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get security roles assign list failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityRoleEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult UpadateSecurityRoleAssign([FromBody]List<SecurityRoleEntity> lstSecurityRoleEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.SaveSecurityUserAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpadateSecurityRoleAssign(lstSecurityRoleEntity, message);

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

    }
}
