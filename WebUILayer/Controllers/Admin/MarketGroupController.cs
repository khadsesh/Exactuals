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
    public class MarketGroupController : PageController<CodesMarketGroupEntity>
    {
        private readonly IBLCodesMarketGroup _BLLogicClass;

        public MarketGroupController(IBLCodesMarketGroup blMarketGroup)
        {
            _BLLogicClass = blMarketGroup;
        }

        protected override CodesMarketGroupEntity GetRecordDetail(CodesMarketGroupEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetMarketGroupDetail(searchModel, message);
        }

        protected override List<CodesMarketGroupEntity> GridSearch(CodesMarketGroupEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetMarketGroupListAll(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(CodesMarketGroupEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddMarketGroupDetail(newEntity, message);
        }

        protected override CodesMarketGroupEntity InternalUpdateExistingDetails(CodesMarketGroupEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateMarketGroupDetail(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(CodesMarketGroupEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteMarketGroupCode(deleteEntity, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<CodesMarketGroupEntity> GetMarketGroupAssign(CodesMarketGroupEntity searchModel)
        {

            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketGroupAssign");
            List<CodesMarketGroupEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetMarketGroupAssign(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Get Roles assigned failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<CodesMarketGroupEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult AddRemoveMarketCodeAssign([FromBody]List<CodesMarketGroupEntity> lstEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.AddRemoveStakeHolderRoleAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.UpdateMarketGroupAssign(lstEntity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Market Group assign/remove Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }
    }
}
