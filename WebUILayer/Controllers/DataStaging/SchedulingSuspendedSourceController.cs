using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    [Route("api/[controller]")]
    public class SchedulingSuspendedSourceController : GridController<SchedulingSuspendedSourceEntity, SchedulingSuspendedSourceGridModel>
    {
        private readonly IBLSchedulingSuspendedSource _BLLogicClass;
        public SchedulingSuspendedSourceController(IBLSchedulingSuspendedSource blSchedulingSuspendedSource)
        {
            _BLLogicClass = blSchedulingSuspendedSource;
        }

        protected override SchedulingSuspendedSourceEntity GetRecordDetail(SchedulingSuspendedSourceEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetSchedulingSuspendedSourceDetail(searchModel, message);
        }
        
        protected override List<SchedulingSuspendedSourceGridModel> GridSearch(SchedulingSuspendedSourceEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetSchedulingSuspendedSource(searchModel, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<SuspendedStatusEntity> GetSuspendedStatus(SchedulingSuspendedSourceEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("SchedulingSuspendedSourceController.GetSuspendedStatus");
            SuspendedStatusEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetSuspendedStatus(searchModel, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SuspendedStatusEntity>(result, message);
        }
    }
}