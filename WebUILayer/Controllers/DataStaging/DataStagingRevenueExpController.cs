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
    public class DataStagingRevenueExpController : PageController<DataStagingRevenuseExpenseDetailEntity>
    {
        private readonly IBLTempDataStagingRevenueExpense _BLLogicClass;
        public DataStagingRevenueExpController(IBLTempDataStagingRevenueExpense blTempDataStagingRevenueExpense)
        {
            _BLLogicClass = blTempDataStagingRevenueExpense;
        }

        protected override DataStagingRevenuseExpenseDetailEntity GetRecordDetail(DataStagingRevenuseExpenseDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetDataStagingSRevenueExpenseDetail(searchModel, message);
        }

        protected override List<DataStagingRevenuseExpenseDetailEntity> GridSearch(DataStagingRevenuseExpenseDetailEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetDataStagingSRevenueExpenseSearchList(searchModel, message);
        }

        [HttpGet("[action]")]
        public MainViewModel<DataStagingRevenueExpenseTotalDetailsEntity> GetRevExpTotalDetails(DataStagingRevenuseExpenseDetailEntity entity)
        {
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            DataStagingRevenueExpenseTotalDetailsEntity result = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    result = _BLLogicClass.GetDataStagingRevenueExpenseTotalDetails(entity, message);
                }
                catch (Exception ex)
                {
                    message.Fail();
                    message.LastUserMessage = "Get Rev Exp Total Details Record List Failed: " + ex.Message;
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    Log(ex);
                }
            }
            return new MainViewModel<DataStagingRevenueExpenseTotalDetailsEntity>(result, message);
        }
    }
}
