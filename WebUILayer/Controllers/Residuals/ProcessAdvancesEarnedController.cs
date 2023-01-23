using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class ProcessAdvancesEarnedController : GridController<ProcessAdvancesEarnedEntity, ProcessAdvancesEarnedGridModel>
    {
        private readonly IBLProcessAdvancesEarned _BLLogicClass;

        public ProcessAdvancesEarnedController(IBLProcessAdvancesEarned bLProcessAdvancesEarned)
        {
            _BLLogicClass = bLProcessAdvancesEarned;
        }

        protected override List<ProcessAdvancesEarnedGridModel> GridSearch(ProcessAdvancesEarnedEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<ProcessAdvancesEarnedGridModel> objData = _BLLogicClass.GetRecordList(searchContext, message);
            RowsLimit = objData.Count;
            return objData;
        }

        protected override ProcessAdvancesEarnedEntity GetRecordDetail(ProcessAdvancesEarnedEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}