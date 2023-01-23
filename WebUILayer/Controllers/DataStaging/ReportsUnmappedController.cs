using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    [Route("api/[controller]")]
    public class ReportsUnmappedController : PageController<ReportsUnmappedEntity>
    {
        private readonly IBLReportsUnmapped _BLLogicClass;
        public ReportsUnmappedController(IBLReportsUnmapped blReportsUnmapped)
        {
            _BLLogicClass = blReportsUnmapped;
        }

        protected override List<ReportsUnmappedEntity> GridSearch(ReportsUnmappedEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override ReportsUnmappedEntity GetRecordDetail(ReportsUnmappedEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpPost("[action]")]
        public JsonResult ReportsUnmappedEmail([FromBody]ReportsUnmappedEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                if (SessionNotValid())
                    SessionExpired(message);
                else
                {
                    SetUserIdentity(message);
                    entity.UserName = message.UserIdentity.UserId;
                    _BLLogicClass.ReportsUnmappedEmail(entity, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Email Successfull.";
                    }
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Email Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }
    }
}