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
    public class StakeHolderRoleController : PageController<StakeHolderRoleEntity>
    {
        private readonly IBLStakeHolderRole _BLLogicClass;

        public StakeHolderRoleController(IBLStakeHolderRole blStakeHolderRole)
        {
            _BLLogicClass = blStakeHolderRole;
        }

        protected override StakeHolderRoleEntity GetRecordDetail(StakeHolderRoleEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderRoleDetail(searchModel, message);
        }

        protected override List<StakeHolderRoleEntity> GridSearch(StakeHolderRoleEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStakeHolderRoles(searchModel, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<StakeHolderRoleEntity> GetStakeHolderRoleAssigned(StakeHolderRoleEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.GetStakeHolderRoleAssigned");
            List<StakeHolderRoleEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetStakeHolderRoleAssigned(searchModel, message);
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Roles assigned failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<StakeHolderRoleEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult AddRemoveStakeHolderRoleAssign([FromBody]List<StakeHolderRoleEntity> lstStakeHolderRoleEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.AddRemoveStakeHolderRoleAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AddRemoveStakeHolderRoleAssign(lstStakeHolderRoleEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Role assign/remove Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }

        protected override StakeHolderRoleEntity InternalUpdateExistingDetails(StakeHolderRoleEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateStakeHolderRoleDetail(updatedEntity, message);
        }
    }
}
