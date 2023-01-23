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
    public class SecurityTabBandController : PageController<SecurityTabBandEntity>
    {
        private readonly IBLSecurityTabBand _BLLogicClass;

        public SecurityTabBandController(IBLSecurityTabBand blSecurityTabBand)
        {
            _BLLogicClass = blSecurityTabBand;
        }

        protected override SecurityTabBandEntity GetRecordDetail(SecurityTabBandEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SecurityTabBandEntity> GridSearch(SecurityTabBandEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityTabBandEntity> GetWindowsTab(SecurityTabBandEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("SecurityTabBandController.GetWindowsTab");
            List<SecurityTabBandEntity> result = null;
            RebuildKeys(result);
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetWindowsTab(searchModel, message);
                RebuildKeys(result);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security get windows tab Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityTabBandEntity>(result, message);

        }

        [HttpGet("[action]")]
        public MainViewModel<SecurityTabBandEntity> GetWindowsTabAssign(SecurityTabBandEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("SecurityTabBandController.GetWindowsTabAssign");
            List<SecurityTabBandEntity> result = null;
            try
            {
                SetUserIdentity(message);
                result = _BLLogicClass.GetWindowsTabAssign(searchModel, message);

            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Security get windows tab assign Failed" + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }

            return new MainViewModel<SecurityTabBandEntity>(result, message);

        }

        [HttpPost("[action]")]
        public JsonResult AddRemoveWindowsTabAssign([FromBody]List<SecurityTabBandEntity> lstSecurityTabBandEntity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterSecurityUserController.SaveSecurityUserAssign");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AddRemoveWindowsTabAssign(lstSecurityTabBandEntity, message);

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
