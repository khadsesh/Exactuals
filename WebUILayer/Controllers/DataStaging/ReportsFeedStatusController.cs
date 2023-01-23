using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class ReportsFeedStatusController : PageController<ReportsFeedStatusEntity>
    {
        private readonly IBLReportsFeedStatus _BLLogicClass;

        public ReportsFeedStatusController(IBLReportsFeedStatus blReportsFeedStatus)
        {
            _BLLogicClass = blReportsFeedStatus;
        }

        protected override List<ReportsFeedStatusEntity> GridSearch(ReportsFeedStatusEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override ReportsFeedStatusEntity GetRecordDetail(ReportsFeedStatusEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}