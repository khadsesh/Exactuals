using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    [Route("api/[controller]")]
    public class DataStagingRequestStatusController : PageController<DataStagingRequestStatusEntity>
    {
        private readonly IBLDataStagingRequestStatus _BLLogicClass;

        public DataStagingRequestStatusController(IBLDataStagingRequestStatus blDataStagingRequestStatus)
        {
            _BLLogicClass = blDataStagingRequestStatus;
        }

        protected override DataStagingRequestStatusEntity GetRecordDetail(DataStagingRequestStatusEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<DataStagingRequestStatusEntity> GridSearch(DataStagingRequestStatusEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        [HttpGet("[action]")]
        public JsonResult UpdateProcessMode(int requestId)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.UpdateProcessMode(requestId, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Record Updated Successfully.";
                    }
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Update Process Mode Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return Json(message);
        }

        [HttpGet("[action]")]
        public JsonResult UpdateRequestStatus(int requestId)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    _BLLogicClass.UpdateRequestStatus(requestId, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Record Created Successfully.";
                    }
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastMessage = "Update Request status Failed " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return Json(message);
        }
    }
}
