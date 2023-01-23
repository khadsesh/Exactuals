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
    public class TmpDataStagingRevenueExpController : PageController<RevenueExpenseDetailEntity>
    {
        private readonly IBLTempDataStagingRevenueExpense _BLLogicClass;
        public TmpDataStagingRevenueExpController(IBLTempDataStagingRevenueExpense blTempDataStagingRevenueExpense)
        {
            _BLLogicClass = blTempDataStagingRevenueExpense;
        }

        protected override RevenueExpenseDetailEntity GetRecordDetail(RevenueExpenseDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRevenueExpenseDetails(searchModel, message);
        }

        protected override List<RevenueExpenseDetailEntity> GridSearch(RevenueExpenseDetailEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpPost("[action]")]
        public MainViewModel<RevenueExpenseProductDetailEntity> GetRevenueExpSearchDetails([FromBody]RevenueExpenseProductDetailEntity entity)
        {
            List<RevenueExpenseProductDetailEntity> results = null;
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                if (SessionNotValid())
                    SessionExpired(message);
                else
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetRevenueExpenseSearchDetails(entity, message);
                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Record Fetched";
                    }
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<RevenueExpenseProductDetailEntity>(results, message);
        }
    }   
}
