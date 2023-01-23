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
    public class SchedulingSourceStatusController : GridController<SchedulingSourceStatusSearchEntity, SchedulingSourceStatusGridModel>
    {
        private readonly IBLSchedulingSourceStatus _BLLogicClass;

        public SchedulingSourceStatusController(IBLSchedulingSourceStatus blSchedulingSourceStatus)
        {
            _BLLogicClass = blSchedulingSourceStatus;
        }

        protected override List<SchedulingSourceStatusGridModel> GridSearch(SchedulingSourceStatusSearchEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetSchedulingSourceStatusItem(SearchContext, message);
        }

        protected override SchedulingSourceStatusSearchEntity GetRecordDetail(SchedulingSourceStatusSearchEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpGet("[action]")]
        public MainViewModel<SchedulingSourceStatusEntity> GetSourceStatusDetails(SchedulingSourceStatusEntity searchModel)
        {
            ExceptionMessage message = new ExceptionMessage("Enter SchedulingSourceStatusController.GetSourceStatusDetails");
            List<SchedulingSourceStatusEntity> result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetSchedulingSourceStatusDetailItem(searchModel, message);
                    if (result != null)
                        for (int i = 0; i < result.Count; i++)
                            result[i].MyIndex = i;
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SchedulingSourceStatusEntity>(result, message);
        }
    }
}
