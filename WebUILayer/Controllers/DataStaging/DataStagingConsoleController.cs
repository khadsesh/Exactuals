using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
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
    public class DataStagingConsoleController : PageController<DataStagingConsoleEntity>
    {
        private readonly IBLDataStagingConsole _BLLogicClass;

        public DataStagingConsoleController(IBLDataStagingConsole blDataStagingConsole)
        {
            _BLLogicClass = blDataStagingConsole;
        }

        protected override DataStagingConsoleEntity GetRecordDetail(DataStagingConsoleEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<DataStagingConsoleEntity> GridSearch(DataStagingConsoleEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override DataStagingConsoleEntity InternalUpdateExistingDetails(DataStagingConsoleEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        [HttpPost("[action]")]
        public JsonResult UpdateClosePeriod([FromBody]DataStagingConsoleClosePeriodUpdateEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {

                    SetUserIdentity(message);
                    _BLLogicClass.UpdateClosePeriod(entity, message);

                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Record Updated Successfully.";
                    }
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = "Update Close Period Failed: " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }

            return Json(message);
        }

        [HttpGet("[action]")]
        public MainViewModel<DataStagingConsoleClosePeriodEntity> GetClosePeriodRecordList(DataStagingConsoleClosePeriodEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<DataStagingConsoleClosePeriodEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetClosePeriodRecordList(entity, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = "Get Close Period Record List Failed: " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<DataStagingConsoleClosePeriodEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<DataStagingConsoleCheckDependencyEntity> GetDependencyRecordList(DataStagingConsoleCheckDependencyEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<DataStagingConsoleCheckDependencyEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetDependencyRecordList(entity, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = "Get Dependency Record List Failed: " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }

            return new MainViewModel<DataStagingConsoleCheckDependencyEntity>(result, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<DataStagingConsoleRollForwardDetailEntity> GetRollForwardDetail(DataStagingConsoleRollForwardDetailEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            DataStagingConsoleRollForwardDetailEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetRollForwardDetail(entity, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = "Get Roll Forward Detail Failed: " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<DataStagingConsoleRollForwardDetailEntity>(result, message);
        }
    }
}
